import { io } from "socket.io-client";

// Use an env variable in production, fall back to localhost for local dev
const SOCKET_URL = import.meta.env.VITE_SERVER_URL || "http://localhost:5000";

export const socket = io(SOCKET_URL, {
  autoConnect: false,
});
