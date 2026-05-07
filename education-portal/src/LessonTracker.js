import React from 'react';

const LessonTracker = ({ lessons = [] }) => {
  return (
    <section className="lesson-tracker">
      <h2>Lesson Tracker</h2>
      <ul>
        {lessons.map((lesson, index) => (
          <li key={index}>
            <strong>{lesson.title}</strong> {lesson.completed ? '✔️' : '❌'}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default LessonTracker;