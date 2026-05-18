import { sendDM, listenDM }
from "./dm.js";

let socket = io();

let user =
localStorage.getItem("user")
|| prompt("Your name");

localStorage.setItem("user", user);

let room = "global";

let dmTarget = null;

/* 💌 OPEN DM */
window.openDM = function(name){

  dmTarget = name;

  document.getElementById("title")
  .innerText =
  "💌 DM: " + name;

  document.getElementById("box")
  .innerHTML = "";

  listenDM(user,name,(msgs)=>{

    document.getElementById("box")
    .innerHTML = "";

    msgs.forEach(addMessage);

  });

}

/* 🚀 SEND */
window.send = async function(){

  let input =
  document.getElementById("msg");

  let text = input.value;

  if(!text) return;

  // 💌 DM
  if(dmTarget){

    await sendDM(
      user,
      dmTarget,
      text
    );

  } else {

    socket.emit("message",{
      user,
      msg:text,
      room,
      time:new Date()
      .toLocaleTimeString()
    });

  }

  input.value = "";

}

/* 💬 RECEIVE ROOM */
socket.on("message",(d)=>{

  if(d.room !== room) return;

  addMessage(d);

});

/* 🎨 ADD MESSAGE */
function addMessage(d){

  let div =
  document.createElement("div");

  div.className = "msg";

  if(
    d.user === user ||
    d.from === user
  ){
    div.classList.add("me");
  }

  div.innerHTML = `
    <div class="avatar"></div>

    <div class="content">

      <div class="name">
        ${d.user || d.from}
      </div>

      <div class="text">
        ${d.msg || d.text}
      </div>

    </div>
  `;

  document
  .getElementById("box")
  .appendChild(div);

  scroll();

}

/* 📜 SCROLL */
function scroll(){

  let box =
  document.getElementById("box");

  box.scrollTop =
  box.scrollHeight;

}