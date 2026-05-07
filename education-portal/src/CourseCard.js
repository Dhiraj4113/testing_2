import React from 'react';

const CourseCard = ({ course }) => {
  return (
    <div className="course-card">
      <h3>{course.title}</h3>
      <p>{course.description}</p>
      <p>Progress: {course.progress}%</p>
      <button>Enroll</button>
    </div>
  );
};

export default CourseCard;