import React from 'react';

const StudentProfileSection = ({ student = {} }) => {
  const { name = 'Student', email = 'student@example.com', achievements = [] } = student;

  return (
    <section className="student-profile-section">
      <h2>Student Profile</h2>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <h3>Achievements</h3>
      <ul>
        {achievements.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </section>
  );
};

export default StudentProfileSection;