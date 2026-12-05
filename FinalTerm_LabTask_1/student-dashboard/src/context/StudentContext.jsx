
import { createContext, useState, useEffect } from "react";

export const StudentContext = createContext();

const initialStudents = [
  {
    name: "Rahim Ahmed",
    id: "2023001",
    avatar: "https://i.pravatar.cc/150?img=12",
    gpa: 3.85,
    major: "Computer Science",
    courses: [
      { courseName: "React", color: "#dbeafe" },
      { courseName: "Python", color: "#dcfce7" },
    ],
  },
  {
    name: "Karim Hasan",
    id: "2023002",
    avatar: "https://i.pravatar.cc/150?img=13",
    gpa: 3.65,
    major: "Software Engineering",
    courses: [
      { courseName: "JavaScript", color: "#fef3c7" },
      { courseName: "Database", color: "#fce7f3" },
    ],
  },
  {
    name: "Nusrat Jahan",
    id: "2023003",
    avatar: "https://i.pravatar.cc/150?img=47",
    gpa: 3.95,
    major: "Computer Science",
    courses: [
      { courseName: "React", color: "#dbeafe" },
      { courseName: "AI", color: "#ede9fe" },
    ],
  },
  {
    name: "Sadia Akter",
    id: "2023004",
    avatar: "https://i.pravatar.cc/150?img=44",
    gpa: 3.75,
    major: "Information Technology",
    courses: [
      { courseName: "Python", color: "#dcfce7" },
      { courseName: "Networking", color: "#ffedd5" },
    ],
  },
];

export function StudentProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState("default");

  const [favorites, setFavorites] = useState([]);
  const [successMessage, setSuccessMessage] = useState("");

  // Load students from localStorage
  useEffect(() => {
    const timer = setTimeout(() => {
      const savedStudents = localStorage.getItem("students");

      if (savedStudents) {
        setStudents(JSON.parse(savedStudents));
      } else {
        setStudents(initialStudents);
      }

      setLoading(false);
      setHasLoaded(true);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  // Save students to localStorage
  useEffect(() => {
    if (hasLoaded) {
      localStorage.setItem("students", JSON.stringify(students));
    }
  }, [students, hasLoaded]);

  // Favorite toggle
  const toggleFavorite = (studentId) => {
    setFavorites((previousFavorites) =>
      previousFavorites.includes(studentId)
        ? previousFavorites.filter((id) => id !== studentId)
        : [...previousFavorites, studentId]
    );
  };

  // Remove student
  const removeStudent = (studentId) => {
    setStudents((previousStudents) =>
      previousStudents.filter((student) => student.id !== studentId)
    );

    setFavorites((previousFavorites) =>
      previousFavorites.filter((id) => id !== studentId)
    );

    setSuccessMessage("Student removed successfully!");
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        setStudents,
        loading,
        searchQuery,
        setSearchQuery,
        sortOption,
        setSortOption,
        favorites,
        toggleFavorite,
        successMessage,
        setSuccessMessage,
        removeStudent,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}
