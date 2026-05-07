import React from 'react';

const AnnouncementsBoard = ({ announcements = [] }) => {
  return (
    <section className="announcements-board">
      <h2>Announcements</h2>
      <ul>
        {announcements.map(announcement => (
          <li key={announcement.id}>
            <strong>{announcement.title}</strong>
            <p>{announcement.date}</p>
            <p>{announcement.content}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default AnnouncementsBoard;