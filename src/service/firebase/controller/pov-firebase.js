import {
  saveDocData,
  deleteDocData,
  loadDocDataById,
  loadDocsData,
  setDocData,
  loadDocsDataWhere,
} from "../config/firebase-firestore";
import { getUserFirebase } from "./user-firebase";

const docName = "povs";

export const savePoVFirebase = async (pov = {}) => {
  const { title, description, points, author } = pov;
  const povData = {
    title: title,
    description: description,
    points: points,
    author: author,
    published: false,
  };
  return await saveDocData(docName, "", povData)
    .then((povSnapshot) => {
      return povPopulate(povSnapshot)
        .then((pov) => {
          return pov;
        })
        .catch((error) => {
          console.warn(`Failed to populate PoV: `, error);
          return povSnapshot;
        });
    })
    .catch((error) => {
      console.warn(`Failed to save PoV: `, error);
      throw error;
    });
};

export const getPoVsFirebase = async () => {
  return await loadDocsData(docName)
    .then((povSnapshots) => {
      return {
        ...povSnapshots,
        docs: povSnapshots?.docs?.map((povData) => {
          return povPopulate(povData)
            .then((pov) => {
              return pov;
            })
            .catch((error) => {
              console.warn(`Failed to populate PoV: `, error);
              return povData;
            });
        }),
      };
    })
    .catch((error) => {
      console.warn(`Failed to get PoVs: `, error);
      throw error;
    });
};

export const getPoVsPublishedFirebase = async () => {
  return await loadDocsDataWhere(docName, 12, {
    field: "published",
    value: true,
  })
    .then((povSnapshots) => {
      return {
        ...povSnapshots,
        docs: povSnapshots?.docs?.map((povData) => {
          return povPopulate(povData)
            .then((pov) => {
              return pov;
            })
            .catch((error) => {
              console.warn(`Failed to populate PoV: `, error);
              return povData;
            });
        }),
      };
    })
    .catch((error) => {
      console.warn(`Failed to get published PoVs: `, error);
      throw error;
    });
};

export const searchPoVsByTitleFirebase = async (title) => {
  return await loadDocsDataWhere(docName, 12, {
    field: "title",
    value: title,
  })
    .then((povSnapshots) => {
      return {
        ...povSnapshots,
        docs: povSnapshots?.docs?.map((povData) => {
          return povPopulate(povData)
            .then((pov) => {
              return pov;
            })
            .catch((error) => {
              console.warn(`Failed to populate PoV: `, error);
              return povData;
            });
        }),
      };
    })
    .catch((error) => {
      console.warn(`Failed to search PoVs by title: `, error);
      throw error;
    });
};

export const getPoVsByAuthorFirebase = async (authorId) => {
  return await loadDocsDataWhere(docName, 12, {
    field: "author",
    value: authorId,
  })
    .then((povSnapshots) => {
      return {
        ...povSnapshots,
        docs: povSnapshots?.docs?.map((povData) => {
          return povPopulate(povData)
            .then((pov) => {
              return pov;
            })
            .catch((error) => {
              console.warn(`Failed to populate PoV: `, error);
              return povData;
            });
        }),
      };
    })
    .catch((error) => {
      console.warn(`Failed to get PoVs by author: `, error);
      throw error;
    });
};

export const getPoVFirebase = async (povId) => {
  return await loadDocDataById(docName, povId, "")
    .then((povSnapshot) => {
      return povPopulate(povSnapshot)
        .then((pov) => {
          return pov;
        })
        .catch((error) => {
          console.warn(`Failed to populate PoV: `, error);
          return povSnapshot;
        });
    })
    .catch((error) => {
      console.warn(`Failed to get PoV: `, error);
      throw error;
    });
};

export const updatePoVFirebase = async (povId, pov) => {
  return await setDocData(docName, povId, "", pov)
    .then((povSnapshot) => {
      return povPopulate(povSnapshot)
        .then((pov) => {
          return pov;
        })
        .catch((error) => {
          console.warn(`Failed to populate PoV: `, error);
          return povSnapshot;
        });
    })
    .catch((error) => {
      console.warn(`Failed to update PoV: `, error);
      throw error;
    });
};

export const deletePoVFirebase = async (povId) => {
  return await deleteDocData(docName, povId).catch((error) => {
    console.warn(`Failed to delete PoV: `, error);
    throw error;
  });
};

const povPopulate = async (povData) => {
  return await getUserFirebase(povData?.author)
    .then((author) => ({
      id: povData?.id,
      exists: true,
      ...povData,
      author,
    }))
    .catch((error) => {
      console.warn(`Failed to load author ${povData?.author}:`, error);
      return {
        id: povData?.id,
        exists: true,
        ...povData,
        author: povData?.author || {},
      };
    });
};
