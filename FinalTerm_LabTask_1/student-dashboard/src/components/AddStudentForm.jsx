
import { useState, useContext } from "react";
import { StudentContext } from "../context/StudentContext";

function AddStudentForm() {

  const {
  students,
  setStudents,
  setSuccessMessage
} = useContext(StudentContext);

  const [formData, setFormData] = useState({
    name: "",
    id: "",
    major: "",
    gpa: "",
    courses: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Form validation
  const validateForm = () => {
    let newErrors = {};

    if (formData.name.trim() === "") {
      newErrors.name = "Name is required";
    }

    if (formData.id.trim() === "") {
      newErrors.id = "Student ID is required";
    } else if (!/^[0-9]+$/.test(formData.id)) {
      newErrors.id = "Student ID must contain numbers only";
    } else if (students.some((student) => student.id === formData.id)) {
      newErrors.id = "Student ID already exists";
    }

    if (formData.major.trim() === "") {
      newErrors.major = "Major is required";
    }

    if (formData.gpa === "") {
      newErrors.gpa = "GPA is required";
    } else if (
      isNaN(Number(formData.gpa)) ||
      Number(formData.gpa) < 0 ||
      Number(formData.gpa) > 4
    ) {
      newErrors.gpa = "GPA must be between 0 and 4.0";
    }

    if (formData.courses.trim() === "") {
      newErrors.courses = "Please enter at least one course";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {

      const newStudent = {
        name: formData.name.trim(),
        id: formData.id.trim(),
        major: formData.major.trim(),
        gpa: Number(formData.gpa),
        avatar: "https://i.pravatar.cc/150?img=50",
        courses: formData.courses.split(",").map((course) => ({
          courseName: course.trim(),
          color: "#dbeafe",
        })).filter((course) => course.courseName !== ""),
      };

      setStudents([...students, newStudent]);

      // Reset form
      setFormData({
        name: "",
        id: "",
        major: "",
        gpa: "",
        courses: "",
      });

      setErrors({});

      setSuccessMessage("Student added successfully!");
    }
  };

  return (
    <div className="add-student-form">

      <h2>Add New Student</h2>

      <form onSubmit={handleSubmit}>

        <div className="form-group">
          <label>Full Name</label>

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter full name"
          />

          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label>Student ID</label>

          <input
            type="text"
            name="id"
            value={formData.id}
            onChange={handleChange}
            placeholder="Enter numeric student ID"
          />

          {errors.id && <p className="error">{errors.id}</p>}
        </div>

        <div className="form-group">
          <label>Major</label>

          <input
            type="text"
            name="major"
            value={formData.major}
            onChange={handleChange}
            placeholder="Enter major"
          />

          {errors.major && <p className="error">{errors.major}</p>}
        </div>

        <div className="form-group">
          <label>GPA</label>

          <input
            type="number"
            name="gpa"
            value={formData.gpa}
            onChange={handleChange}
            placeholder="Enter GPA (0-4.0)"
            step="0.01"
            min="0"
            max="4"
          />

          {errors.gpa && <p className="error">{errors.gpa}</p>}
        </div>

        <div className="form-group">
          <label>Courses (comma-separated)</label>

          <input
            type="text"
            name="courses"
            value={formData.courses}
            onChange={handleChange}
            placeholder="React, Python, Database"
          />

          {errors.courses && <p className="error">{errors.courses}</p>}
        </div>

        <button type="submit">
          Add Student
        </button>

      </form>

    </div>
  );
}

export default AddStudentForm;
