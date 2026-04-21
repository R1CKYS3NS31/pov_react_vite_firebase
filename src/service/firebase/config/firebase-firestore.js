import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from "firebase/firestore";
import { firebaseApp } from "./firebase-config";

const firestore = getFirestore(firebaseApp);

/**
 * Save data to a collection.
 */
export const saveDocData = (collectionName, pathSegment = "", docData) => {
  const colRef = pathSegment
    ? collection(firestore, collectionName, pathSegment)
    : collection(firestore, collectionName);

  return addDoc(colRef, {
    ...docData,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
    .then((docRef) => ({
      id: docRef.id,
      path: docRef.path,
    }))
    .catch((error) => {
      throw error;
    });
};

/**
 * Load documents from a collection with limit and optional filters.
 */
export const loadDocsData = (collectionName, limitNo = 12) => {
  const colRef = collection(firestore, collectionName);
  const q = query(colRef, limit(limitNo));

  return getDocs(q)
    .then((snapshot) => ({
      size: snapshot.size,
      empty: snapshot.empty,
      docs: snapshot.docs.map((doc) => ({
        id: doc.id,
        exists: doc.exists(),
        ...doc.data(),
      })),
    }))
    .catch((error) => {
      throw error;
    });
};

/**
 * Load a single document by ID.
 */
export const loadDocDataById = (collectionName, docId, ...pathSegments) => {
  const docRef = doc(firestore, collectionName, docId, ...pathSegments);

  return getDoc(docRef)
    .then((docSnap) => ({
      id: docSnap.id,
      exists: docSnap.exists(),
      ...docSnap.data(),
    }))
    .catch((error) => {
      throw error;
    });
};

/**
 * Load documents with a simple WHERE filter.
 */
export const loadDocsDataWhere = (
  collectionName,
  limitNo = 12,
  filter = { field: "", value: "" },
) => {
  const colRef = collection(firestore, collectionName);
  const q = query(
    colRef,
    where(filter.field, "==", filter.value),
    limit(limitNo),
  );

  return getDocs(q)
    .then((snapshot) => ({
      size: snapshot.size,
      empty: snapshot.empty,
      docs: snapshot.docs.map((docSnap) => ({
        id: docSnap.id,
        exists: docSnap.exists(),
        ...docSnap.data(),
      })),
    }))
    .catch((error) => {
      throw error;
    });
};

/**
 * Set (overwrite/merge) a document by ID.
 */
export const setDocData = (
  collectionName,
  docId,
  docData = {},
  ...pathSegments
) => {
  const docRef = doc(firestore, collectionName, docId, ...pathSegments);

  return setDoc(
    docRef,
    {
      ...docData,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  )
    .then(() => ({
      id: docId,
      success: true,
    }))
    .catch((error) => {
      throw error;
    });
};

/**
 * Update a document by ID.
 */
export const updateDocData = (
  collectionName,
  docId,
  docData = {},
  ...pathSegments
) => {
  const docRef = doc(firestore, collectionName, docId, ...pathSegments);

  return updateDoc(docRef, {
    ...docData,
    updatedAt: serverTimestamp(),
  })
    .then(() => ({
      id: docId,
      success: true,
    }))
    .catch((error) => {
      throw error;
    });
};

/**
 * Delete a document by ID.
 */
export const deleteDocData = (collectionName, docId, ...pathSegments) => {
  const docRef = doc(firestore, collectionName, docId, ...pathSegments);

  return deleteDoc(docRef)
    .then(() => ({
      id: docId,
      success: true,
    }))
    .catch((error) => {
      throw error;
    });
};
