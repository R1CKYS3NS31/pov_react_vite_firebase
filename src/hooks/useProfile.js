import { useFetchData } from "./useFetchData";
import { getUserFirebase } from "../service/firebase/controller/user-firebase";
import { getPoVsByAuthorFirebase } from "../service/firebase/controller/pov-firebase";
import { useNotificationHandler } from "./useNotificationHandler";

export const useProfile = (userId) => {
  const notificationHandler = useNotificationHandler();
  const { notification, closeNotification } = notificationHandler;

  const { data: profile, loading: loadingProfile } = useFetchData(
    userId ? getUserFirebase : null,
    userId,
    { notificationHandler },
  );

  const { data: userPovsData, loading: loadingPovs } = useFetchData(
    userId ? getPoVsByAuthorFirebase : null,
    userId,
    { notificationHandler },
  );

  const userPovs = (userPovsData?.docs || []).map((doc) => ({
    id: doc.id,
    ...doc,
  }));

  return {
    profile,
    userPovs,
    loadingProfile: loadingProfile || loadingPovs,
    notification,
    closeNotification,
  };
};
