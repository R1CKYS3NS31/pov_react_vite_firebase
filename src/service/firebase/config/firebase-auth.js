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

/**
 * Sign in with Google Popup.
 */
export const signInWithGoogleAuth = () => {
  const provider = new GoogleAuthProvider();
  return signInWithPopup(auth, provider).then((result) => result.user);
};

/**
 * Sign up with email/password and set profile.
 */
export const signUpUserWithEmailAndPassword = (
  email,
  password,
  displayName,
  displayPicture
) => {
  return createUserWithEmailAndPassword(auth, email, password).then((userCredential) => {
    const user = userCredential.user;
    return updateProfile(user, {
      displayName,
      photoURL: displayPicture,
    }).then(() => user);
  });
};

/**
 * Sign in with email/password.
 */
export const signInUserWithEmailAndPassword = (email, password) => {
  return signInWithEmailAndPassword(auth, email, password).then((userCredential) => userCredential.user);
};

/**
 * Sign out.
 */
export const signOutFirebaseUser = () => {
  return signOut(auth);
};

/**
 * Check if user is signed in.
 */
export const isUserSignedIn = () => !!auth.currentUser;

/**
 * Get current user.
 */
export const getCurrentUser = () => auth.currentUser;

/**
 * Update current user's profile.
 */
export const updateUserProfile = (displayName, displayPicture) => {
  const user = auth.currentUser;
  if (!user) return Promise.reject(new Error("User not signed in"));

  return updateProfile(user, {
    displayName,
    photoURL: displayPicture,
  }).then(() => user);
};

/**
 * Update current user's email.
 */
export const updateUserEmailFirebase = (email) => {
  const user = auth.currentUser;
  if (!user) return Promise.reject(new Error("User not signed in"));

  return updateEmail(user, email);
};

/**
 * Update current user's password.
 */
export const updateUserPasswordFirebase = (password) => {
  const user = auth.currentUser;
  if (!user) return Promise.reject(new Error("User not signed in"));

  return updatePassword(user, password);
};

/**
 * Send email verification.
 */
export const sendVerificationEmail = () => {
  const user = auth.currentUser;
  if (!user) return Promise.reject(new Error("User not signed in"));

  return sendEmailVerification(user);
};

/**
 * Send password reset email.
 */
export const sendResetPasswordEmail = (email) => {
  return sendPasswordResetEmail(auth, email);
};

/**
 * Delete user account.
 */
export const deleteUserAccount = () => {
  const user = auth.currentUser;
  if (!user) return Promise.reject(new Error("User not signed in"));

  return deleteUser(user);
};
