
import { useState } from "react";

import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";

import {
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
} from "./services/studentService";

import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [mode, setMode] = useState("list");
  const [loading, setLoading] = useState(false);

  // Load students manually
  const handleLoad = async () => {
    try {
      setLoading(true);
      const data = await getStudents();
      setStudents(data);
    } catch (error) {
      alert("Unable to load students");
    } finally {
      setLoading(false);
    }
  };

  // Add student
  const handleAdd = async (student) => {
    try {
      await addStudent(student);
      alert("Student added successfully!");
      setMode("list");
    } catch (error) {
      alert("Unable to add student");
    }
  };

  // Edit student
  const handleEdit = async (student) => {
    try {
      await updateStudent(selectedStudent.id, student);
      alert("Student updated successfully!");
      setSelectedStudent(null);
      setMode("list");
    } catch (error) {
      alert("Unable to update student");
    }
  };

  // Delete student
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await deleteStudent(id);
      alert("Student deleted successfully!");
    } catch (error) {
      alert("Unable to delete student");
    }
  };

  // Open edit form
  const openEditForm = (student) => {
    setSelectedStudent(student);
    setMode("edit");
  };

  // Open student details
  const openDetails = (student) => {
    setSelectedStudent(student);
    setMode("details");
  };

  return (
    <div className="App">
      <h1>Student Management System</h1>

      <button onClick={handleLoad} disabled={loading}>
        {loading ? "Loading..." : "Load Students"}
      </button>

      {mode === "list" && (
        <StudentList
          students={students}
          onAdd={() => setMode("add")}
          onView={openDetails}
          onEdit={openEditForm}
          onDelete={handleDelete}
        />
      )}

      {mode === "add" && (
        <StudentForm
          onSubmit={handleAdd}
          onCancel={() => setMode("list")}
        />
      )}

      {mode === "edit" && (
        <StudentForm
          editStudent={selectedStudent}
          onSubmit={handleEdit}
          onCancel={() => {
            setSelectedStudent(null);
            setMode("list");
          }}
        />
      )}

      {mode === "details" && (
        <StudentDetails
          student={selectedStudent}
          onBack={() => setMode("list")}
        />
      )}
    </div>
  );
}

export default App;
