import {
  deleteDocData,
  loadDocDataById,
  loadDocsData,
  setDocData,
  updateDocData,
  saveDocData,
} from "../config/firebase-firestore";

const docName = "users";
export const saveUserFirebase = async (user = {}) => {
    const {displayName, name, email, displayPicture, isUser } = user;

    const userData = {
      name: {
        first: await name.first,
        last: await name.last,
      },
      displayName,
      email: email,
      displayPicture: displayPicture ,
      isUser: isUser || true,
    };
    return await saveDocData(docName, "", userData)
    .then((userSnapshot) => {
      return getUserFirebase(userSnapshot?.id)
      .then((user) => {
        return user;
      }).catch((error) => {
        console.warn(`Failed to get user: `, error);
        return userSnapshot
      });
    }).catch((error) => {
      console.warn(`Failed to save user: `, error);
      throw error;
    });
};

export const setUserFirebase = async (user = {}) => {
    const { uid,displayName, name, email, displayPicture, isUser } = user;

    const userData = {
      name: {
        first: await name.first,
        last: await name.last,
      },
      displayName,
      email: email,
      displayPicture: displayPicture,
      isUser: isUser || true,
    };

    return await setDocData(docName, uid, "", userData)
    .then((userSnapshot) => {
      return getUserFirebase(userSnapshot?.id)
      .then((user) => {
        return user;
      }).catch((error) => {
        console.warn(`Failed to get user: `, error);
        return userSnapshot;
      });
    }).catch((error) => {
      console.warn(`Failed to set user: `, error);
      throw error;
    }); 
};

export const getUsersFirebase = async () => {
    return await loadDocsData(docName)
    .then((users)=>{
      return users
    }) 
    .catch((error) => {
      console.warn(`Failed to get users: `, error);
      throw error;  
    });
};

export const getUserFirebase = async (userId) => {
    return await loadDocDataById(docName, userId)
    .then((user) => {
      return user
    }).catch((error) => {
      console.warn(`Failed to get user: `, error);
      throw error;
    });
};

export const updateUserFirebase = async (userId, user) => {
    return await updateDocData(docName, userId, "", user)
      .then((userSnapshot) => {
        return getUserFirebase(userSnapshot?.id)
          .catch((error) => {
          console.warn(`Failed to get user: `, error);
          return {
            ...user,
            id: userSnapshot?.id,
            exists: true,
        };
      });
    }).catch((error) => {
      console.warn(`Failed to update user: `, error);
      throw error; 
    });
};

export const deleteUserFirebase = async (userId) => {
    return await deleteDocData(docName, userId).then((deletedUser) => {
      return deletedUser
    }).catch((error) => {
      console.warn(`Failed to delete user: `, error);
      throw error;
    });
};
