import React, { useState, useEffect, useLayoutEffect } from "react";

export default function App() {
  // ================= useState =================
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "Ali",
      course: "React JS",
      batch: "2026",
    },
    {
      id: 2,
      name: "Sara",
      course: "Node JS",
      batch: "2025",
    },
  ]);

  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [batch, setBatch] = useState("");

  const [editId, setEditId] = useState(null);

  // ================= useEffect =================
  useEffect(() => {
    console.log("Student Data Updated");
  }, [students]);

  // ================= useLayoutEffect =================
  useLayoutEffect(() => {
    document.title = `Students (${students.length})`;
  }, [students]);

  // ================= CREATE =================
  function addStudent() {
    if (!name || !course || !batch) {
      alert("Please fill all fields");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name,
      course,
      batch,
    };

    setStudents([...students, newStudent]);

    clearFields();
  }

  // ================= READ =================
  // students.map()

  // ================= DELETE =================
  function deleteStudent(id) {
    const filteredStudents = students.filter(
      (student) => student.id !== id
    );

    setStudents(filteredStudents);
  }

  // ================= EDIT =================
  function editStudent(student) {
    setName(student.name);
    setCourse(student.course);
    setBatch(student.batch);

    setEditId(student.id);
  }

  // ================= UPDATE =================
  function updateStudent() {
    const updatedStudents = students.map((student) =>
      student.id === editId
        ? {
            ...student,
            name,
            course,
            batch,
          }
        : student
    );

    setStudents(updatedStudents);

    setEditId(null);

    clearFields();
  }

  // ================= Clear Fields =================
  function clearFields() {
    setName("");
    setCourse("");
    setBatch("");
  }

  // ================= Component + Props =================
  function StudentCard(props) {
    return (
      <div style={styles.card}>
        <h2>{props.name}</h2>

        <p>
          <strong>Course:</strong> {props.course}
        </p>

        <p>
          <strong>Batch:</strong> {props.batch}
        </p>

        <div style={styles.buttonGroup}>
          <button
            style={styles.editBtn}
            onClick={() => props.edit(props.student)}
          >
            Edit
          </button>

          <button
            style={styles.deleteBtn}
            onClick={() => props.remove(props.id)}
          >
            Delete
          </button>
        </div>
      </div>
    );
  }

  // ================= JSX =================
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>
        Student Management System (CRUD)
      </h1>

      {/* ================= Form ================= */}
      <div style={styles.form}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Enter Course"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
          style={styles.input}
        />

        <input
          type="text"
          placeholder="Enter Batch"
          value={batch}
          onChange={(e) => setBatch(e.target.value)}
          style={styles.input}
        />

        {editId ? (
          <button style={styles.updateBtn} onClick={updateStudent}>
            Update Student
          </button>
        ) : (
          <button style={styles.addBtn} onClick={addStudent}>
            Add Student
          </button>
        )}
      </div>

      {/* ================= Mapping ================= */}
      <div style={styles.grid}>
        {students.map((student) => (
          <StudentCard
            key={student.id}
            id={student.id}
            name={student.name}
            course={student.course}
            batch={student.batch}
            student={student}
            remove={deleteStudent}
            edit={editStudent}
          />
        ))}
      </div>
    </div>
  );
}

// ================= Styles =================
const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to right, #0f2027, #203a43, #2c5364)",
    padding: "30px",
    fontFamily: "Arial",
    color: "white",
  },

  heading: {
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "40px",
  },

  form: {
    display: "flex",
    flexWrap: "wrap",
    gap: "15px",
    justifyContent: "center",
    marginBottom: "40px",
  },

  input: {
    padding: "12px",
    width: "220px",
    borderRadius: "10px",
    border: "none",
    outline: "none",
    fontSize: "16px",
  },

  addBtn: {
    padding: "12px 20px",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#00c853",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },

  updateBtn: {
    padding: "12px 20px",
    border: "none",
    borderRadius: "10px",
    backgroundColor: "#2962ff",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: "20px",
  },

  card: {
    backgroundColor: "white",
    color: "#222",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 5px 15px rgba(0,0,0,0.3)",
  },

  buttonGroup: {
    display: "flex",
    gap: "10px",
    marginTop: "15px",
  },

  editBtn: {
    flex: 1,
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#2962ff",
    color: "white",
    cursor: "pointer",
  },

  deleteBtn: {
    flex: 1,
    padding: "10px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#d50000",
    color: "white",
    cursor: "pointer",
  },
};


// ==========================================================
// STUDENT MANAGEMENT SYSTEM (CRUD APPLICATION)
// ==========================================================
//
// This React JS application is a modern Student Management
// System built using functional components and React Hooks.
//
// ----------------------------------------------------------
// FEATURES OF THIS APPLICATION
// ----------------------------------------------------------
//
// 1. CREATE OPERATION
//    - User can add new student records.
//
// 2. READ OPERATION
//    - All students are displayed dynamically using map().
//
// 3. UPDATE OPERATION
//    - Existing student data can be edited and updated.
//
// 4. DELETE OPERATION
//    - User can remove any student record.
//
// ----------------------------------------------------------
// REACT CONCEPTS USED
// ----------------------------------------------------------
//
// useState
// - Used for managing form data and student records.
//
// useEffect
// - Runs whenever student data changes.
// - Useful for side effects like API calls and logging.
//
// useLayoutEffect
// - Updates browser title before screen rendering.
//
// Components
// - StudentCard component improves code reusability.
//
// Props
// - Data is passed from parent component to child component.
//
// Mapping
// - students.map() dynamically renders all student cards.
//
// Conditional Rendering
// - Shows Add button or Update button based on edit mode.
//
// Event Handling
// - Handles button clicks and input changes.
//
// ----------------------------------------------------------
// WHY THIS PROJECT IS GOOD
// ----------------------------------------------------------
//
// ✔ Uses complete CRUD functionality.
// ✔ Uses modern React Hooks.
// ✔ Responsive and attractive UI.
// ✔ Real-world application concept.
// ✔ Demonstrates component-based architecture.
// ✔ Clean and reusable code structure.
// ✔ Beginner + Intermediate React concepts included.
// ✔ Shows practical understanding of React development.
//
// ----------------------------------------------------------
// EDUCATIONAL PURPOSE
// ----------------------------------------------------------
//
// This project is excellent for learning:
// - React fundamentals
// - State management
// - Dynamic rendering
// - Component communication
// - Form handling
// - CRUD operations
// - React Hooks
//
// ==========================================================