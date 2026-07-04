# 💬 Real-Time Chat Application

A real-time chat application built with **React.js**, **Express.js**, and **Socket.IO**. Users join with a username, then send and receive messages instantly in a clean, responsive chat interface.

## Features

- Join the chat by entering a username (no login/password required)
- Real-time messaging powered by Socket.IO (WebSockets)
- Live "online users" list
- "User joined" / "user left" system notifications
- Typing indicator ("X is typing...")
- Clean, responsive chat UI (own messages vs. others' messages styled differently)
- Timestamps on every message

## Tech Stack

- **Frontend:** React.js (Vite), Socket.IO Client
- **Backend:** Node.js, Express.js, Socket.IO
- **Styling:** Plain CSS (no external UI library required)

## Project Structure

```
realtime-chat-app/
├── client/                 # React frontend (Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── JoinForm.jsx
│   │   │   ├── ChatRoom.jsx
│   │   │   └── Message.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── socket.js
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── server/                 # Express + Socket.IO backend
│   ├── server.js
│   ├── .gitignore
│   └── package.json
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

## Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/realtime-chat-app.git
cd realtime-chat-app
```

### 2. Set up the backend (server)

```bash
cd server
npm install
npm start
```

The server will start on **http://localhost:5000** by default. You should see:
```
Server listening on port 5000
```

> To run with auto-restart during development, use `npm run dev` instead (uses `nodemon`).

### 3. Set up the frontend (client)

Open a **new terminal window/tab**, then:

```bash
cd client
npm install
```

Create a `.env` file in the `client/` folder (or copy `.env.example`):

```bash
cp .env.example .env
```

By default it points to `http://localhost:5000`. Update `VITE_SERVER_URL` if your backend runs elsewhere.

Start the client:

```bash
npm run dev
```

The app will be available at **http://localhost:5173** (Vite's default port).

### 4. Try it out

1. Open `http://localhost:5173` in two different browser tabs/windows (or two different browsers).
2. Enter a different username in each.
3. Start chatting — messages appear instantly in both tabs, along with join/leave notifications and a typing indicator.

## Environment Variables

| Location | Variable          | Description                         | Default                  |
|----------|-------------------|--------------------------------------|---------------------------|
| client   | `VITE_SERVER_URL` | URL of the Socket.IO backend server  | `http://localhost:5000`  |
| server   | `PORT`            | Port the Express server listens on   | `5000`                    |

## Building for Production

```bash
cd client
npm run build
```

This generates a static `dist/` folder that can be deployed to any static host (Netlify, Vercel, GitHub Pages, etc.). Make sure to set `VITE_SERVER_URL` to your deployed backend's URL before building.

The server can be deployed to any Node hosting platform (Render, Railway, Heroku, etc.) — just make sure to run `npm install && npm start` there, and update the Socket.IO CORS origin in `server/server.js` to your deployed frontend's URL for production use.

## How It Works (Brief Overview)

- On joining, the client emits a `join` event with the username. The server stores it against the socket ID and broadcasts a `userJoined` system message plus an updated `userList` to everyone.
- Sending a message emits a `chatMessage` event; the server attaches the sender's username and timestamp and broadcasts it to all connected clients (including the sender), keeping message order consistent.
- Typing state is emitted on every keystroke (debounced) via a `typing` event, which the server relays to everyone except the sender.
- On disconnect, the server removes the user and broadcasts a `userLeft` message plus the updated user list.

## License

This project is open source and free to use for learning/assignment purposes.
