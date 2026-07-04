const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
app.use(cors());

const server = http.createServer(app);

// Allow the client dev server (and any origin in production) to connect
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

const PORT = process.env.PORT || 5000;

// Keep track of connected users: { socketId: username }
const connectedUsers = {};

app.get("/", (req, res) => {
  res.send("Chat server is running.");
});

io.on("connection", (socket) => {
  console.log(`Socket connected: ${socket.id}`);

  // A user joins the chat with a username
  socket.on("join", (username) => {
    connectedUsers[socket.id] = username;

    // Let everyone know a new user joined
    socket.broadcast.emit("userJoined", {
      username,
      message: `${username} joined the chat`,
      time: new Date().toISOString(),
    });

    // Send the updated user list to everyone
    io.emit("userList", Object.values(connectedUsers));
  });

  // Relay a chat message to everyone (including sender for consistent ordering)
  socket.on("chatMessage", (data) => {
    const username = connectedUsers[socket.id] || "Anonymous";
    io.emit("chatMessage", {
      username,
      message: data.message,
      time: new Date().toISOString(),
    });
  });

  // Typing indicator
  socket.on("typing", (isTyping) => {
    const username = connectedUsers[socket.id];
    if (!username) return;
    socket.broadcast.emit("typing", { username, isTyping });
  });

  // Handle disconnect
  socket.on("disconnect", () => {
    const username = connectedUsers[socket.id];
    if (username) {
      socket.broadcast.emit("userLeft", {
        username,
        message: `${username} left the chat`,
        time: new Date().toISOString(),
      });
      delete connectedUsers[socket.id];
      io.emit("userList", Object.values(connectedUsers));
    }
    console.log(`Socket disconnected: ${socket.id}`);
  });
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
