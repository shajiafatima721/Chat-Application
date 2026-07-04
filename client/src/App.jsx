import { useState } from "react";
import JoinForm from "./components/JoinForm";
import ChatRoom from "./components/ChatRoom";
import "./App.css";

function App() {
  const [username, setUsername] = useState(null);

  const handleJoin = (name) => setUsername(name);
  const handleLeave = () => setUsername(null);

  return (
    <div className="app">
      {username ? (
        <ChatRoom username={username} onLeave={handleLeave} />
      ) : (
        <JoinForm onJoin={handleJoin} />
      )}
    </div>
  );
}

export default App;
