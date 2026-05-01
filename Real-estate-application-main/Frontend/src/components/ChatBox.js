import React, { useEffect, useState } from "react";
import { sendMessage, getMessages } from "../services/api";
import "./ChatBox.css";

function ChatBox({ propertyId, ownerId, userId }) {

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  // ================= FETCH MESSAGES =================
  const fetchMessages = async () => {
    try {
      const res = await getMessages({
        propertyId,
        senderId: userId,
        receiverId: ownerId
      });
      setMessages(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchMessages();

    // 🔁 Auto refresh every 3 sec (simple real-time)
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, []);

  // ================= SEND MESSAGE =================
  const handleSend = async () => {
    if (!text.trim()) return;

    try {
      await sendMessage({
        senderId: userId,
        receiverId: ownerId,
        propertyId,
        content: text
      });

      setText("");
      fetchMessages();

    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="chat-container">

      <h3>💬 Chat with Owner</h3>

      {/* MESSAGES */}
      <div className="chat-messages">
        {messages.length === 0 ? (
          <p style={{ color: "#aaa" }}>No messages yet</p>
        ) : (
          messages.map((m) => (
            <div
              key={m.id}
              className={
                m.senderId === userId
                  ? "message right"
                  : "message left"
              }
            >
              {m.content}
            </div>
          ))
        )}
      </div>

      {/* INPUT */}
      <div className="chat-input">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type message..."
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />

        <button onClick={handleSend}>Send</button>
      </div>

    </div>
  );
}

export default ChatBox;