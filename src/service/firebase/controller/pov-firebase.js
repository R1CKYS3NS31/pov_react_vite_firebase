import {
  saveDocData,
  deleteDocData,
  loadDocDataById,
  loadDocsData,
  setDocData,
  loadDocsDataWhere,
} from "../config/firebase-firestore";
import { getUserFirebase } from "./user-firebase";

const collectionName = "povs";

/**
 * Save a new PoV and populate author.
 */
export const savePoVFirebase = (pov = {}) => {
  const { title, description, points, author } = pov;
  const povData = {
    title: title || "",
    description: description || "",
    points: points || "", // points of view from the author - string
    author: author || "",
    published: false,
  };

  return saveDocData(collectionName, "", povData)
    .then((snapshot) => getPoVFirebase(snapshot.id))
    .catch((error) => {
      console.warn(`Failed to save PoV: `, error);
      throw error;
    });
};

/**
 * Get all PoVs with populated authors.
 */
export const getPoVsFirebase = () => {
  return loadDocsData(collectionName)
    .then((snapshot) => {
      const populatePromises = snapshot.docs.map((doc) => povPopulate(doc));
      return Promise.all(populatePromises).then((populatedDocs) => ({
        ...snapshot,
        docs: populatedDocs,
      }));
    })
    .catch((error) => {
      console.warn(`Failed to get PoVs: `, error);
      throw error;
    });
};

/**
 * Get published PoVs with populated authors.
 */
export const getPoVsPublishedFirebase = () => {
  return loadDocsDataWhere(collectionName, 12, {
    field: "published",
    value: true,
  })
    .then((snapshot) => {
      const populatePromises = snapshot.docs.map((doc) => povPopulate(doc));
      return Promise.all(populatePromises).then((populatedDocs) => ({
        ...snapshot,
        docs: populatedDocs,
      }));
    })
    .catch((error) => {
      console.warn(`Failed to get published PoVs: `, error);
      throw error;
    });
};

/**
 * Search PoVs by title.
 */
export const searchPoVsByTitleFirebase = (title) => {
  return loadDocsDataWhere(collectionName, 12, {
    field: "title",
    value: title,
  })
    .then((snapshot) => {
      const populatePromises = snapshot.docs.map((doc) => povPopulate(doc));
      return Promise.all(populatePromises).then((populatedDocs) => ({
        ...snapshot,
        docs: populatedDocs,
      }));
    })
    .catch((error) => {
      console.warn(`Failed to search PoVs by title: `, error);
      throw error;
    });
};

/**
 * Get PoVs by author.
 */
export const getPoVsByAuthorFirebase = (authorId) => {
  return loadDocsDataWhere(collectionName, 12, {
    field: "author",
    value: authorId,
  })
    .then((snapshot) => {
      const populatePromises = snapshot.docs.map((doc) => povPopulate(doc));
      return Promise.all(populatePromises).then((populatedDocs) => ({
        ...snapshot,
        docs: populatedDocs,
      }));
    })
    .catch((error) => {
      console.warn(`Failed to get PoVs by author: `, error);
      throw error;
    });
};

/**
 * Get a single PoV with populated author.
 */
export const getPoVFirebase = (povId) => {
  return loadDocDataById(collectionName, povId)
    .then((snapshot) => povPopulate(snapshot))
    .catch((error) => {
      console.warn(`Failed to get PoV: `, error);
      throw error;
    });
};

/**
 * Update PoV.
 */
export const updatePoVFirebase = (povId, pov) => {
  return setDocData(collectionName, povId, pov)
    .then(() => getPoVFirebase(povId))
    .catch((error) => {
      console.warn(`Failed to update PoV: `, error);
      throw error;
    });
};

/**
 * Delete PoV.
 */
export const deletePoVFirebase = (povId) => {
  return deleteDocData(collectionName, povId)
    .catch((error) => {
      console.warn(`Failed to delete PoV: `, error);
      throw error;
    });
};

/**
 * Helper to populate PoV author.
 */
const povPopulate = (povData) => {
  if (!povData?.author) {
    return Promise.resolve({
      ...povData,
      author: {},
    });
  }

  return getUserFirebase(povData.author)
    .then((author) => ({
      ...povData,
      author,
    }))
    .catch((error) => {
      console.warn(`Failed to load author ${povData.author}:`, error);
      return {
        ...povData,
        author: { id: povData.author }, // Return ID if fetch fails
      };
    });
};
