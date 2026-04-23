import { useState, useCallback, useEffect } from "react";
import { getAuth, onAuthStateChanged } from "firebase/auth";
import { useNotificationHandler } from "./useNotificationHandler";
import {
  signInUserWithEmailAndPassword,
  signUpUserWithEmailAndPassword,
  signInWithGoogleAuth,
  signOutFirebaseUser,
} from "../service/firebase/config/firebase-auth";

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);

  const notificationHandler = useNotificationHandler();
  const { notification, notify, closeNotification, handleApiError } =
    notificationHandler;

  const auth = getAuth();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, [auth]);

  const isAuthenticated = useCallback(() => !!user, [user]);

  const handleSignUp = useCallback(
    (email, password, displayName, displayPicture) => {
      setAuthLoading(true);
      return signUpUserWithEmailAndPassword(
        email,
        password,
        displayName,
        displayPicture,
      )
        .then((user) => {
          notify("Account created and signed in successfully!", "success");
          return user;
        })
        .catch(handleApiError)
        .finally(() => setAuthLoading(false));
    },
    [notify, handleApiError],
  );

  const handleSignIn = useCallback(
    (email, password) => {
      setAuthLoading(true);
      return signInUserWithEmailAndPassword(email, password)
        .then((user) => {
          notify("Signed in successfully!", "success");
          return user;
        })
        .catch(handleApiError)
        .finally(() => setAuthLoading(false));
    },
    [notify, handleApiError],
  );

  const handleGoogleSignIn = useCallback(() => {
    setAuthLoading(true);
    return signInWithGoogleAuth()
      .then((user) => {
        notify("Signed in with Google successfully!", "success");
        return user;
      })
      .catch(handleApiError)
      .finally(() => setAuthLoading(false));
  }, [notify, handleApiError]);

  const handleSignOut = useCallback(() => {
    setAuthLoading(true);
    return signOutFirebaseUser()
      .then(() => {
        notify("User account signed out successfully!", "success");
      })
      .catch(handleApiError)
      .finally(() => setAuthLoading(false));
  }, [notify, handleApiError]);

  return {
    account: user,
    loading: loading || authLoading,
    isAuthenticated: isAuthenticated(),
    notification,
    closeNotification,
    handleSignUp,
    handleSignIn,
    handleGoogleSignIn,
    handleSignOut,
  };
};
