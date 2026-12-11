import { Server } from "socket.io";
import http from "http";
import express from "express";

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  // Detect dropped connections promptly so contact status stays current.
  pingInterval: 5_000,
  pingTimeout: 7_000,
  cors: {
    origin: ["http://localhost:5173"],
  },
});

export function getReceiverSocketId(userId) {
  return userSockets.get(String(userId))?.at(-1);
}

const userSockets = new Map();

function broadcastPresence() {
  io.emit("getOnlineUsers", [...userSockets.keys()]);
}

io.on("connection", (socket) => {
  console.log("A user connected", socket.id);

  const userId = socket.handshake.query.userId;
  if (typeof userId !== "string" || !userId) return;

  const connections = userSockets.get(userId) ?? [];
  connections.push(socket.id);
  userSockets.set(userId, connections);
  socket.on("requestOnlineUsers", () => {
    socket.emit("getOnlineUsers", [...userSockets.keys()]);
  });
  broadcastPresence();

  socket.on("disconnect", () => {
    console.log("A user disconnected", socket.id);
    const remaining = userSockets.get(userId).filter((id) => id !== socket.id);
    if (remaining.length) {
      userSockets.set(userId, remaining);
    } else {
      userSockets.delete(userId);
      broadcastPresence();
    }
  });
});

export { io, app, server };
