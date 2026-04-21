import { initializeApp } from "firebase/app";

const config = {

  apiKey: "[GCP_API_KEY]",

  authDomain: "pov-firebase.firebaseapp.com",

  projectId: "pov-firebase",

  storageBucket: "pov-firebase.firebasestorage.app",

  messagingSenderId: "105213180884",

  appId: "1:105213180884:web:bccb1f72bd2b05e4997441",

  measurementId: "G-0639D77MJV"

};

export const firebaseApp = initializeApp(config);
