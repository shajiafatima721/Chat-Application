import { useEffect, useRef, useState } from "react";
import { socket } from "../socket";
import Message from "./Message";

function ChatRoom({ username, onLeave }) {
  const [messages, setMessages] = useState([]);
  const [users, setUsers] = useState([]);
  const [input, setInput] = useState("");
  const [typingUser, setTypingUser] = useState(null);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    socket.connect();
    socket.emit("join", username);

    socket.on("chatMessage", (data) => {
      setMessages((prev) => [...prev, { ...data, type: "chat" }]);
    });

    socket.on("userJoined", (data) => {
      setMessages((prev) => [...prev, { ...data, type: "system" }]);
    });

    socket.on("userLeft", (data) => {
      setMessages((prev) => [...prev, { ...data, type: "system" }]);
    });

    socket.on("userList", (userList) => {
      setUsers(userList);
    });

    socket.on("typing", ({ username: typer, isTyping }) => {
      setTypingUser(isTyping ? typer : null);
    });

    return () => {
      socket.off("chatMessage");
      socket.off("userJoined");
      socket.off("userLeft");
      socket.off("userList");
      socket.off("typing");
      socket.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    socket.emit("chatMessage", { message: trimmed });
    socket.emit("typing", false);
    setInput("");
  };

  const handleInputChange = (e) => {
    setInput(e.target.value);
    socket.emit("typing", true);

    if (typingTimeoutRef.current) clearTimeout(typingTimeoutRef.current);
    typingTimeoutRef.current = setTimeout(() => {
      socket.emit("typing", false);
    }, 1200);
  };

  const handleLeave = () => {
    socket.disconnect();
    onLeave();
  };

  return (
    <div className="chat-container">
      <aside className="sidebar">
        <h2>Online ({users.length})</h2>
        <ul className="user-list">
          {users.map((u, i) => (
            <li key={i}>
              <span className="status-dot" /> {u}
              {u === username && " (you)"}
            </li>
          ))}
        </ul>
        <button className="leave-btn" onClick={handleLeave}>
          Leave Chat
        </button>
      </aside>

      <main className="chat-main">
        <header className="chat-header">
          <h2>💬 Chat Room</h2>
          <span>Logged in as <strong>{username}</strong></span>
        </header>

        <div className="messages-list">
          {messages.map((msg, i) => (
            <Message key={i} msg={msg} isOwn={msg.username === username} />
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="typing-indicator">
          {typingUser ? `${typingUser} is typing...` : "\u00A0"}
        </div>

        <form className="message-form" onSubmit={sendMessage}>
          <input
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={handleInputChange}
          />
          <button type="submit">Send</button>
        </form>
      </main>
    </div>
  );
}

export default ChatRoom;
