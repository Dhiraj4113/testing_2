import React from 'react';

const InstructorPanel = ({ instructors = [] }) => {
  return (
    <section className="instructor-panel">
      <h2>Instructors</h2>
      <ul>
        {instructors.map(instructor => (
          <li key={instructor.id}>
            <h3>{instructor.name}</h3>
            <p>Contact: {instructor.contact}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default InstructorPanel;