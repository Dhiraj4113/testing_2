import React from 'react';

const AssignmentsList = ({ assignments = [] }) => {
  return (
    <section className="assignments-list">
      <h2>Assignments</h2>
      <ul>
        {assignments.map(assignment => (
          <li key={assignment.id}>
            <strong>{assignment.title}</strong>
            <p>Due: {assignment.dueDate}</p>
            <p>Status: {assignment.status}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default AssignmentsList;