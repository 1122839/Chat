import { db } from "./firebase.js";
import { doc, setDoc, deleteDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

// ➕ إرسال طلب
export async function addFriend(from,to){
  await setDoc(doc(db,"friendRequests",from+"_"+to),{
    from,to,status:"pending"
  });
}

// ✅ قبول
export async function acceptFriend(id,from,to){
  await setDoc(doc(db,"friends",id),{
    users:[from,to]
  });

  await deleteDoc(doc(db,"friendRequests",id));
}