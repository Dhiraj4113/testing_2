import React from 'react';

const TypingInput = ({ onSendMessage }) => {
  const handleSubmit = (e) => {
    e.preventDefault();
    const message = e.target.elements.message.value.trim();
    if (message) {
      onSendMessage(message);
      e.target.reset();
    }
  };

  return (
    <form className="typing-input" onSubmit={handleSubmit}>
      <input type="text" name="message" placeholder="Type a message..." />
      <button type="submit">Send</button>
    </form>
  );
};

export default TypingInput;