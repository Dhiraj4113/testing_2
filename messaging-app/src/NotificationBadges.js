import React from 'react';

const NotificationBadges = ({ notifications = {} }) => {
  const { messages = 0, calls = 0 } = notifications;

  return (
    <div className="notification-badges">
      {messages > 0 && <span className="badge badge-messages">{messages} new messages</span>}
      {calls > 0 && <span className="badge badge-calls">{calls} missed calls</span>}
    </div>
  );
};

export default NotificationBadges;