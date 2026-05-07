import React from 'react';

const ActiveChatWindow = ({ messages = [] }) => {
  return (
    <section className="active-chat-window">
      <h2>Chat</h2>
      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div key={index} className="chat-message">
            <strong>{msg.sender}:</strong> {msg.text}
          </div>
        ))}
      </div>
    </section>
  );
};

export default ActiveChatWindow;