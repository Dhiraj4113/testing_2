import React from 'react';

const ConversationList = ({ conversations = [] }) => {
  return (
    <section className="conversation-list">
      <h2>Conversations</h2>
      <ul>
        {conversations.map(convo => (
          <li key={convo.id} className={convo.unread ? 'unread' : ''}>
            <strong>{convo.contactName}</strong>
            <p>{convo.lastMessage}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ConversationList;