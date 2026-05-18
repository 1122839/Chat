import { auth } from "./firebase.js";
import { GoogleAuthProvider, signInWithPopup }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

import { db } from "./firebase.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const provider = new GoogleAuthProvider();

export async function login(){

  const res = await signInWithPopup(auth, provider);

  const user = {
    uid: res.user.uid,
    name: res.user.displayName,
    photo: res.user.photoURL
  };

  await setDoc(doc(db,"users",user.uid), user, {merge:true});

  localStorage.setItem("user", user.uid);

  return user;
}