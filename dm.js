import { db } from "./firebase.js";
import { collection, addDoc, query, orderBy, onSnapshot }
from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

function chatId(a,b){
  return [a,b].sort().join("_");
}

// إرسال رسالة
export async function sendDM(from,to,text){
  await addDoc(collection(db,"dms"),{
    chatId:chatId(from,to),
    from,
    to,
    text,
    time:Date.now()
  });
}

// استقبال الرسائل
export function listenDM(a,b,cb){

  const q = query(collection(db,"dms"), orderBy("time"));

  onSnapshot(q,(snap)=>{
    let msgs = [];

    snap.forEach(d=>{
      let m = d.data();

      if(m.chatId === chatId(a,b)){
        msgs.push(m);
      }
    });

    cb(msgs);
  });
}