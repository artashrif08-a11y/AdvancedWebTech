
import { useContext } from "react";
import PropTypes from "prop-types";

import CourseTag from "./CourseTag";
import { StudentContext } from "../context/StudentContext";

function StudentCard({
  name,
  id,
  avatar,
  gpa,
  major,
  courses,
}) {
  const {
    favorites,
    toggleFavorite,
    removeStudent,
  } = useContext(StudentContext);

  const isFavorite = favorites.includes(id);

  return (
    <div className="student-card">
      <img
        src={avatar}
        alt={name}
        className="student-avatar"
      />

      <h2>{name}</h2>

      <p>Student ID: {id}</p>
      <p>Major: {major}</p>
      <p>GPA: {gpa}</p>

      <div className="courses">
        <h4>Enrolled Courses:</h4>

        {courses.map((course, index) => (
          <CourseTag
            key={index}
            courseName={course.courseName}
            color={course.color}
          />
        ))}
      </div>

      <button
        className={isFavorite ? "favorite active" : "favorite"}
        onClick={() => toggleFavorite(id)}
      >
        {isFavorite ? "❤️ Favorited" : "♡ Add Favorite"}
      </button>

      <button
        className="remove-button"
        onClick={() => removeStudent(id)}
      >
        🗑️ Remove Student
      </button>
    </div>
  );
}

StudentCard.propTypes = {
  name: PropTypes.string.isRequired,
  id: PropTypes.string.isRequired,
  avatar: PropTypes.string.isRequired,
  gpa: PropTypes.number.isRequired,
  major: PropTypes.string.isRequired,
  courses: PropTypes.array.isRequired,
};

export default StudentCard;
