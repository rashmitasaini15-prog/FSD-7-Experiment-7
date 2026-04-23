import { useEffect, useState, useRef } from "react";
import socket from "../socket";

function Chat({ username }) {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState("");
  const [users, setUsers] = useState([]);

  const bottomRef = useRef();

  useEffect(() => {
    socket.emit("join", username);

    socket.on("message", (msg) => {
      setMessages(prev => [...prev, msg]);
    });

    socket.on("typing", (msg) => {
      setTyping(msg);
    });

    socket.on("userList", (list) => {
      setUsers(list);
    });

  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (message.trim()) {
      socket.emit("sendMessage", { username, text: message });
      setMessage("");
      socket.emit("stopTyping");
    }
  };

  const handleTyping = (e) => {
    setMessage(e.target.value);
    socket.emit("typing", username);

    setTimeout(() => {
      socket.emit("stopTyping");
    }, 1000);
  };

  return (
    <div className="container mt-4">

      <h3>
        Chat Room | Online: {users.map(u => u.username).join(", ")}
      </h3>

      <div className="border p-3" style={{ height: "300px", overflowY: "auto" }}>
        {messages.map((msg, i) => (
          <div key={i}>
            {msg.type === "system" ? (
              <p><i>{msg.text}</i></p>
            ) : (
              <p>
                <b>{msg.username}</b>: {msg.text} <small>{msg.time}</small>
              </p>
            )}
          </div>
        ))}
        <div ref={bottomRef}></div>
      </div>

      <p>{typing}</p>

      <div className="d-flex">
        <input
          value={message}
          onChange={handleTyping}
          className="form-control"
          placeholder="Type a message..."
        />

        <button className="btn btn-primary" onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
}

export default Chat;