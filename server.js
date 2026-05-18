const express = require("express");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

let users = {};
let messages = {};

app.use(express.static("public"));

io.on("connection",(socket)=>{

  socket.on("join",(name)=>{
    socket.user = name;
    users[socket.id] = name;

    io.emit("online", Object.values(users));
  });

  // 💬 message
  socket.on("message",(data)=>{

    let msg = {
      id: Date.now(),
      user: data.user,
      msg: data.msg,
      room: data.room,
      time: new Date().toLocaleTimeString()
    };

    if(!messages[data.room]) messages[data.room] = [];
    messages[data.room].push(msg);

    io.emit("message", msg);
  });

  // ✏️ edit message
  socket.on("edit",(data)=>{
    io.emit("edit", data);
  });

  // 🗑 delete message
  socket.on("delete",(id)=>{
    io.emit("delete", id);
  });

  // 💌 DM
  socket.on("dm",(data)=>{
    io.emit("dm", data);
  });

  socket.on("disconnect",()=>{
    delete users[socket.id];
    io.emit("online", Object.values(users));
  });

});

const PORT = process.env.PORT || 3000;

http.listen(PORT, () => {
  console.log("Server running 🔥");
});