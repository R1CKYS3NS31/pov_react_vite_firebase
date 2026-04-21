import {
  GoogleAuthProvider,
  createUserWithEmailAndPassword,
  deleteUser,
  getAuth,
  sendEmailVerification,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateCurrentUser,
  updateEmail,
  updatePassword,
  updateProfile,
} from "firebase/auth";
import { firebaseApp } from "./firebase-config";

const auth = getAuth(firebaseApp);
auth.useDeviceLanguage();

// Sign-in PoV in Firebase using popup auth and Google as the identity provider.
export const signInWithGoogleAUth = async () => {
  const provider = new GoogleAuthProvider();
  return await signInWithPopup(auth, provider);
};

// sign-up
export const signUpUserWithEmailAndPassword = async (
  email,
  password,
  displayName,
  displayPicture
) => {
  return await createUserWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      const user = userCredential.user;
      updateProfile(user, {
        displayName: displayName,
        photoURL: displayPicture,
      }).catch((error) => {
        throw error;
      });
      return user;
    })
    .catch((error) => {
      throw error;
    });
};

// sign-in
export const signInUserWithEmailAndPassword = async (email, password) => {
  return signInWithEmailAndPassword(auth, email, password)
    .then((userCredential) => {
      return userCredential.user;
    })
    .catch((error) => {
      throw error;
    });
};

// sign-out of PoV
export const signOutFirebaseUser = async () => {
  return await signOut(auth);
};

// Returns true if a user is signed-in.
export const isUserSignedIn = () => {
  return !!auth.currentUser;
};

// Triggers when the auth state change for instance when the user signs-in or signs-out.
export const getCurrentUser = () => {
  return auth.currentUser;
};

export const updateUserProfile = async (displayName, displayPicture) => {
  if (getCurrentUser()) {
    return await updateProfile(auth.currentUser, {
      displayName: displayName,
      photoURL: displayPicture,
    })
      .then(() => {
        return auth.currentUser;
      })
      .catch((error) => {
        throw error;
      });
  } else {
    throw Error("please sign-in");
  }
};

export const updateUserEmailFirebase = async (email) => {
  return await updateEmail(auth.currentUser, email)
    .then(() => {
      return;
    })
    .catch((error) => {
      throw error;
    });
};

export const updateUserPasswordFirebase = async (password) => {
  return await updatePassword(auth.currentUser, password)
    .then(() => {
      return;
    })
    .catch((error) => {
      throw error;
    });
};

// const updateUserDetails = async (user = currentUser()) => {
//     return await updateCurrentUser(auth, user);
// };

// const resetUserEmail = async (user) => {
//   if (currentUser) {
//     return await sendEmailVerification(currentUser)
//       .then(async () => {
//         await updateEmail(currentUser, user.email)
//           .then(() => {
//             return currentUser;
//           })
//           .catch((error) => {
//             throw error;
//           });
//       })
//       .catch((error) => {
//         throw error;
//       });
//   } else {
//     return Error("please sign-in");
//   }
// };

// const resetUserPassword = async (user) => {
//   if (currentUser) {
//     return await sendEmailVerification(currentUser)
//       .then(async () => {
//         return await sendPasswordResetEmail(auth, user.email)
//           .then(async () => {
//             return await updatePassword(currentUser, user.password)
//               .then(() => {
//                 return currentUser;
//               })
//               .catch((error) => {
//                 throw error;
//               });
//           })
//           .catch((error) => {
//             throw error;
//           });
//       })
//       .catch((error) => {
//         throw error;
//       });
//   } else throw Error("please sign-in");
// };

// const deleteUserProfile = async () => {
//   if (currentUser) {
//     await deleteUser(currentUser)
//       .then(() => {
//         return
//       })
//       .catch((error) => {
//         throw error;
//       });
//   } else {
//     return Error("please sign-in");
//   }
// };
