import { useState, useCallback } from "react";
import { useFetchData } from "./useFetchData";
import {
  savePoVFirebase,
  deletePoVFirebase,
  getPoVsFirebase,
  searchPoVsByTitleFirebase,
  updatePoVFirebase,
} from "../service/firebase/controller/pov-firebase";
import { useNotificationHandler } from "./useNotificationHandler";

export const usePov = ({
  search = "",
  page = 0,
  size = 30,
  sortBy = "createdAt",
} = {}) => {
  const [createLoading, setCreateLoading] = useState(false);
  const [updateLoading, setUpdateLoading] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const notificationHandler = useNotificationHandler();
  const { notification, notify, closeNotification, handleApiError } =
    notificationHandler;

  // Fetching all PoVs
  const { data: allPovsData, loading: allLoading } = useFetchData(
    getPoVsFirebase,
    { page, size, sortBy },
    { notificationHandler },
  );

  // Fetching searched PoVs
  const { data: searchedPovsData, loading: searchLoading } = useFetchData(
    search ? () => searchPoVsByTitleFirebase(search) : null,
    search,
    { notificationHandler },
  );

  const allPovs = (allPovsData?.docs || []).map((doc) => ({
    id: doc.id,
    ...doc,
  }));
  const searchedAllPovs = (searchedPovsData?.docs || []).map((doc) => ({
    id: doc.id,
    ...doc,
  }));

  const createPov = useCallback(
    (povData) => {
      setCreateLoading(true);
      return savePoVFirebase(povData)
        .then((response) => {
          if (response) notify("PoV created successfully!", "success");
          return response;
        })
        .catch(handleApiError)
        .finally(() => setCreateLoading(false));
    },
    [handleApiError, notify],
  );

  const updatePov = useCallback(
    (povId, povData) => {
      setUpdateLoading(true);
      return updatePoVFirebase(povId, povData)
        .then((response) => {
          if (response) notify("PoV updated successfully!", "success");
          return response;
        })
        .catch(handleApiError)
        .finally(() => setUpdateLoading(false));
    },
    [handleApiError, notify],
  );

  const deletePov = useCallback(
    (povId) => {
      setDeleteLoading(true);
      return deletePoVFirebase(povId)
        .then((response) => {
          if (response) notify("PoV deleted successfully!", "success");
          return response;
        })
        .catch(handleApiError)
        .finally(() => setDeleteLoading(false));
    },
    [handleApiError, notify],
  );

  return {
    allPovs,
    searchedAllPovs,
    loading: allLoading || searchLoading,
    createLoading,
    updateLoading,
    deleteLoading,
    createPov,
    updatePov,
    deletePov,
    closeNotification,
    notification,
  };
};
