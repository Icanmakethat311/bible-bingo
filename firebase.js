

import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {

  getAuth,

  signInAnonymously,

  signInWithEmailAndPassword,

  signOut,

  onAuthStateChanged

} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {

  getDatabase,

  ref,

  set,

  get,

  update,

  onValue,

  remove,

  runTransaction,

  serverTimestamp

} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

const firebaseConfig = {

  apiKey: "AIzaSyCBWQFK7cotP-uLyNRB-QP8UtdCuZCiNRo",

  authDomain: "bible-bingo-3bdcd.firebaseapp.com",

  databaseURL: "https://bible-bingo-3bdcd-default-rtdb.firebaseio.com/",

  projectId: "bible-bingo-3bdcd",

  storageBucket: "bible-bingo-3bdcd.firebasestorage.app",

  messagingSenderId: "500756953251",

  appId: "1:500756953251:web:1db1ab21249fb87c8d2716"

};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const db = getDatabase(app);

const HOST_UID = "Vjg1rSp11ZaXUOY0lU9mCjNWBDK2";

function isHost() {

  return auth.currentUser?.uid === HOST_UID;

}

export {

  app,

  auth,

  db,

  HOST_UID,

  isHost,

  signInAnonymously,

  signInWithEmailAndPassword,

  signOut,

  onAuthStateChanged,

  ref,

  set,

  get,

  update,

  onValue,

  remove,

  runTransaction,

  serverTimestamp

};

console.log("Bible Bingo Firebase initialized");
