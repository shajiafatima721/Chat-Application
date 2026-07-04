import { useState } from "react";

function JoinForm({ onJoin }) {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = username.trim();
    if (!trimmed) {
      setError("Please enter a username");
      return;
    }
    if (trimmed.length > 20) {
      setError("Username must be 20 characters or less");
      return;
    }
    onJoin(trimmed);
  };

  return (
    <div className="join-container">
      <form className="join-card" onSubmit={handleSubmit}>
        <h1>💬 Real-Time Chat</h1>
        <p className="subtitle">Enter a username to join the conversation</p>
        <input
          type="text"
          placeholder="Your username"
          value={username}
          onChange={(e) => {
            setUsername(e.target.value);
            setError("");
          }}
          autoFocus
        />
        {error && <span className="error-text">{error}</span>}
        <button type="submit">Join Chat</button>
      </form>
    </div>
  );
}

export default JoinForm;
