import { db } from "./firebase.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

export async function setOnline(uid){
  await setDoc(doc(db,"users",uid), {
    online:true,
    lastSeen:Date.now()
  }, {merge:true});
}

export async function setOffline(uid){
  await setDoc(doc(db,"users",uid), {
    online:false,
    lastSeen:Date.now()
  }, {merge:true});
}