

import { useState } from "react";
import StudentService from "../services/StudentService";

function StudentForm({ onStudentAdded }) {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    age: ""
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    const age = Number(student.age);

    if (student.name.trim().length < 3) {
      setMessage("Name must contain at least 3 characters");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email)) {
      setMessage("Please enter a valid email address");
      return;
    }

    if (!Number.isInteger(age) || age < 1 || age > 100) {
      setMessage("Age must be between 1 and 100");
      return;
    }

    try {
      await StudentService.addStudent({
        ...student,
        name: student.name.trim(),
        age
      });

      setMessage("Student added successfully!");

      setStudent({
        name: "",
        email: "",
        age: ""
      });

      if (onStudentAdded) {
        onStudentAdded();
      }
    } catch (error) {
      setMessage(
        error.response?.status === 409
          ? "Email already exists"
          : "Unable to add student. Check backend and email."
      );
    }
  };

  return (
    <div className="form-container">
      <h2>Add New Student</h2>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Enter Student Name"
          value={student.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Enter Email"
          value={student.email}
          onChange={handleChange}
          required
        />

        <input
          name="age"
          type="number"
          placeholder="Enter Age"
          value={student.age}
          onChange={handleChange}
          required
        />

        <button type="submit">Add Student</button>
      </form>

      {message && <p className="form-message">{message}</p>}
    </div>
  );
}

export default StudentForm;
