function formatTime(isoString) {
  const date = new Date(isoString);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function Message({ msg, isOwn }) {
  if (msg.type === "system") {
    return <div className="system-message">{msg.message}</div>;
  }

  return (
    <div className={`message-row ${isOwn ? "own" : "other"}`}>
      <div className={`message-bubble ${isOwn ? "own" : "other"}`}>
        {!isOwn && <span className="message-username">{msg.username}</span>}
        <p className="message-text">{msg.message}</p>
        <span className="message-time">{formatTime(msg.time)}</span>
      </div>
    </div>
  );
}

export default Message;
