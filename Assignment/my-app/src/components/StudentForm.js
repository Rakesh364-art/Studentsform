import React, { useState, useEffect } from "react";

function StudentForm({ addStudent, editingStudent, updateStudent }) {

const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [age, setAge] = useState("");

useEffect(() => {
  if (editingStudent) {
    setName(editingStudent.name);
    setEmail(editingStudent.email);
    setAge(editingStudent.age);
  }
}, [editingStudent]);

const handleSubmit = (e) => {
  e.preventDefault();

  if (!name || !email || !age) {
    alert("All fields required");
    return;
  }

  const emailRegex = /\S+@\S+\.\S+/;

  if (!emailRegex.test(email)) {
    alert("Invalid Email");
    return;
  }

  const student = {
    id: editingStudent ? editingStudent.id : Date.now(),
    name,
    email,
    age
  };

  if (editingStudent) {
    updateStudent(student);
  } else {
    addStudent(student);
  }

  setName("");
  setEmail("");
  setAge("");
};

return (
  <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>

    <input
      type="text"
      placeholder="Name"
      value={name}
      onChange={(e) => setName(e.target.value)}
    />

    <input
      type="email"
      placeholder="Email"
      value={email}
      onChange={(e) => setEmail(e.target.value)}
    />

    <input
      type="number"
      placeholder="Age"
      value={age}
      onChange={(e) => setAge(e.target.value)}
    />

    <button type="submit">
      {editingStudent ? "Update Student" : "Add Student"}
    </button>

  </form>
);
}

export default StudentForm;