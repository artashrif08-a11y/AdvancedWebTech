
import { useContext, useEffect } from "react";

import DashboardHeader from "./components/DashboardHeader";
import StudentCard from "./components/StudentCard";
import StatBadge from "./components/StatBadge";
import SearchBar from "./components/SearchBar";
import SortControls from "./components/SortControls";
import AddStudentForm from "./components/AddStudentForm";
import { StudentContext } from "./context/StudentContext";

import "./App.css";

function App() {

 const {
  students,
  loading,
  searchQuery,
  sortOption,
  favorites,
  successMessage,
  setSuccessMessage,
} = useContext(StudentContext);
  // Filter students
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    student.major.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Sort students
  const sortedStudents = [...filteredStudents].sort((a, b) => {

    if (sortOption === "name") {
      return a.name.localeCompare(b.name);
    }

    if (sortOption === "gpa") {
      return b.gpa - a.gpa;
    }

    return 0;
  });

  // Update browser title
  useEffect(() => {
    document.title =
      `Dashboard — ${filteredStudents.length} Students`;
  }, [filteredStudents.length]);
   

// Automatically hide success notification after 3 seconds
useEffect(() => {
  if (successMessage) {
    const timer = setTimeout(() => {
      setSuccessMessage("");
    }, 3000);

    return () => clearTimeout(timer);
  }
}, [successMessage, setSuccessMessage]);


  return (
    <div className="app">

      {loading ? (
        <div className="loading">
          Loading students...
        </div>
      ) : (
        <>

          <DashboardHeader
            title="Student Dashboard"
            tagline="Welcome to your academic management portal"
            favoriteCount={favorites.length}
          />
          {successMessage && (
  <div className="success-message">
    ✅ {successMessage}
  </div>
)}
          <main className="dashboard">

            <section className="stats-section">

              <StatBadge
                label="Total Students"
                value={students.length}
              />

              <StatBadge
                label="Total Courses"
                value={4}
              />

              <StatBadge
                label="Average GPA"
                value="3.80"
              />

            </section>
<AddStudentForm />

<h2 className="section-title">
  Our Students
</h2>

<SearchBar />

<SortControls />

<section className="student-grid">
              {sortedStudents.length > 0 ? (

                sortedStudents.map((student) => (
                  <StudentCard
                    key={student.id}
                    name={student.name}
                    id={student.id}
                    avatar={student.avatar}
                    gpa={student.gpa}
                    major={student.major}
                    courses={student.courses}
                  />
                ))

              ) : (
                <p>No students found.</p>
              )}

            </section>

            <section className="additional-stats">

              <h2>Academic Overview</h2>

              <StatBadge
                label="Active Students"
                value={students.length}
              />

              <StatBadge
                label="Highest GPA"
                value="3.95"
              />

            </section>

          </main>

        </>
      )}

    </div>
  );
}

export default App;
