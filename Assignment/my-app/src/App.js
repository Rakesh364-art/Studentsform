 import React, { useState, useEffect } from "react";
import StudentForm from "./components/StudentForm";
import StudentTable from "./components/StudentTable";
import * as XLSX from "xlsx";

function App() {

const [students, setStudents] = useState([]);
const [editingStudent, setEditingStudent] = useState(null);
const [loading, setLoading] = useState(true);

useEffect(() => {
  setTimeout(() => {
    setStudents([
      { id: 1, name: "Rakesh", email: "rakesh@gmail.com", age: 23 },
      { id: 2, name: "Rahul", email: "rahul@gmail.com", age: 24 }
    ]);
    setLoading(false);
  }, 1000);
}, []);

const addStudent = (student) => {
  setStudents([...students, { ...student, id: Date.now() }]);
};

const updateStudent = (student) => {
  setStudents(
    students.map((s) => (s.id === student.id ? student : s))
  );
  setEditingStudent(null);
};

const deleteStudent = (id) => {
  if (window.confirm("Are you sure you want to delete?")) {
    setStudents(students.filter((s) => s.id !== id));
  }
};

const downloadExcel = () => {
  const worksheet = XLSX.utils.json_to_sheet(students);
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Students");
  XLSX.writeFile(workbook, "students.xlsx");
};

if (loading) {
  return <h2>Loading Students...</h2>;
}

return (
  <div style={{ padding: "20px" }}>
    <h1>Students Management</h1>

    <StudentForm
      addStudent={addStudent}
      editingStudent={editingStudent}
      updateStudent={updateStudent}
    />

    <button onClick={downloadExcel}>Download Excel</button>

    <StudentTable
      students={students}
      deleteStudent={deleteStudent}
      setEditingStudent={setEditingStudent}
    />
  </div>
);
}

export default App;
