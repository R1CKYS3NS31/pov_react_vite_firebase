import {
  deleteDocData,
  loadDocDataById,
  loadDocsData,
  setDocData,
  updateDocData,
  saveDocData,
} from "../config/firebase-firestore";

const collectionName = "users";

/**
 * Create a new user with generated ID.
 */
export const saveUserFirebase = (user = {}) => {
  const { displayName, name, email, displayPicture, isUser } = user;

  const userData = {
    name: {
      first: name?.first || "",
      last: name?.last || "",
    },
    displayName: displayName || "",
    email: email || "",
    displayPicture: displayPicture || "",
    isUser: isUser ?? true,
  };

  return saveDocData(collectionName, "", userData)
    .then((snapshot) => getUserFirebase(snapshot.id))
    .catch((error) => {
      console.warn(`Failed to save user: `, error);
      throw error;
    });
};

/**
 * Create or overwrite user with specific UID.
 */
export const setUserFirebase = (user = {}) => {
  const { uid, displayName, name, email, displayPicture, isUser } = user;

  if (!uid) return Promise.reject(new Error("UID is required for setUserFirebase"));

  const userData = {
    name: {
      first: name?.first || "",
      last: name?.last || "",
    },
    displayName: displayName || "",
    email: email || "",
    displayPicture: displayPicture || "",
    isUser: isUser ?? true,
  };

  return setDocData(collectionName, uid, userData)
    .then(() => getUserFirebase(uid))
    .catch((error) => {
      console.warn(`Failed to set user: `, error);
      throw error;
    });
};

/**
 * Get all users.
 */
export const getUsersFirebase = () => {
  return loadDocsData(collectionName)
    .catch((error) => {
      console.warn(`Failed to get users: `, error);
      throw error;
    });
};

/**
 * Get single user by ID.
 */
export const getUserFirebase = (userId) => {
  if (!userId) return Promise.reject(new Error("User ID is required"));
  
  return loadDocDataById(collectionName, userId)
    .catch((error) => {
      console.warn(`Failed to get user ${userId}: `, error);
      throw error;
    });
};

/**
 * Update user details.
 */
export const updateUserFirebase = (userId, user) => {
  if (!userId) return Promise.reject(new Error("User ID is required"));

  return updateDocData(collectionName, userId, user)
    .then(() => getUserFirebase(userId))
    .catch((error) => {
      console.warn(`Failed to update user: `, error);
      throw error;
    });
};

/**
 * Delete user.
 */
export const deleteUserFirebase = (userId) => {
  if (!userId) return Promise.reject(new Error("User ID is required"));

  return deleteDocData(collectionName, userId)
    .catch((error) => {
      console.warn(`Failed to delete user: `, error);
      throw error;
    });
};
