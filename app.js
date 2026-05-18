let socket = io();

let user = localStorage.getItem("user");

if(!user){
  user = prompt("Enter your name:");
  localStorage.setItem("user", user);
}

let room = "global";
let dmTarget = null;

socket.emit("join", user);

/* INIT (history) */
socket.on("init",(data)=>{
  if(data[room]){
    data[room].forEach(addMsg);
  }
});

/* ROOM */
function setRoom(r){
  room = r;
  dmTarget = null;
  document.getElementById("box").innerHTML = "";
}

/* SEND */
function send(){
  let msg = document.getElementById("msg").value;
  if(!msg) return;

  if(dmTarget){
    socket.emit("dm",{from:user,to:dmTarget,msg});
  } else {
    socket.emit("message",{user,msg,room});
  }

  document.getElementById("msg").value = "";
}

/* RECEIVE */
socket.on("message",(d)=>{
  if(d.room !== room) return;
  addMsg(d);
});

function addMsg(d){
  let div = document.createElement("div");
  div.className = "msg";

  if(d.user === user) div.classList.add("me");

  div.innerHTML = `<b>${d.user}</b><br>${d.msg}`;

  document.getElementById("box").appendChild(div);

  document.getElementById("box").scrollTop =
  document.getElementById("box").scrollHeight;
}

/* ONLINE */
socket.on("online",(users)=>{
  document.getElementById("online").innerHTML =
  "<b>Online</b><br>" +
  users.map(u=>`<div class="room" onclick="openDM('${u}')">🟢 ${u}</div>`).join("");
});

/* DM */
function openDM(name){
  dmTarget = name;
  document.getElementById("title").innerText = "💌 DM: " + name;
  document.getElementById("box").innerHTML = "";
}

socket.on("dm",(d)=>{
  if(d.from !== user && d.to !== user) return;
  addMsg({user:d.from,msg:"💌 "+d.msg});
});