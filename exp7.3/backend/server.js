const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});

let users = [];

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join", (username) => {
    users.push({ id: socket.id, username });

    io.emit("userList", users);
    io.emit("message", {
      type: "system",
      text: `${username} joined the chat`
    });
  });

  socket.on("sendMessage", (data) => {
    io.emit("message", {
      type: "chat",
      username: data.username,
      text: data.text,
      time: new Date().toLocaleTimeString()
    });
  });

  socket.on("typing", (username) => {
    socket.broadcast.emit("typing", `${username} is typing...`);
  });

  socket.on("stopTyping", () => {
    socket.broadcast.emit("typing", "");
  });

  socket.on("disconnect", () => {
    const user = users.find(u => u.id === socket.id);

    if (user) {
      users = users.filter(u => u.id !== socket.id);

      io.emit("userList", users);
      io.emit("message", {
        type: "system",
        text: `${user.username} left the chat`
      });
    }

    console.log("User disconnected");
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});
