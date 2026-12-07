

import { useEffect, useState } from "react";
import StudentService from "../services/StudentService";

function Marks() {
    const [students, setStudents] = useState([]);
    const [studentId, setStudentId] = useState("");
    const [marks, setMarks] = useState([]);
    const [subject, setSubject] = useState("");
    const [score, setScore] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Load students when component opens
    useEffect(() => {
        loadStudents();
    }, []);

    // Get all students
    const loadStudents = async () => {
        try {
            const response = await StudentService.getAllStudents();
            setStudents(response.data);
        } catch (error) {
            console.error("Error loading students:", error);
            setMessage("Unable to load students!");
        }
    };

    // Get marks by student ID
    const loadMarks = async (id) => {
        try {
            const response = await StudentService.getMarks(id);
            setMarks(response.data);
        } catch (error) {
            console.error("Error loading marks:", error);
            setMarks([]);
            setMessage("Unable to load marks!");
        }
    };

    // Handle student selection
    const handleStudentChange = (e) => {
        const id = e.target.value;

        setStudentId(id);
        setMarks([]);
        setSubject("");
        setScore("");
        setMessage("");

        if (id) {
            loadMarks(id);
        }
    };

    // Add marks with validation
    const addMarks = async (e) => {
        e.preventDefault();
        setMessage("");

        if (!studentId) {
            setMessage("Please select a student!");
            return;
        }

        if (subject.trim().length < 2) {
            setMessage("Subject must contain at least 2 characters!");
            return;
        }

        const numericMarks = Number(score);

        if (
            score.trim() === "" ||
            !Number.isFinite(numericMarks) ||
            numericMarks < 0 ||
            numericMarks > 100
        ) {
            setMessage("Marks must be between 0 and 100!");
            return;
        }

        try {
            setLoading(true);

            await StudentService.addMarks(studentId, {
                subject: subject.trim(),
                marks: numericMarks
            });

            setMessage("Marks added successfully!");

            setSubject("");
            setScore("");

            await loadMarks(studentId);

        } catch (error) {
            console.error("Error adding marks:", error);
            setMessage("Unable to add marks!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="form-container">

            <h2>Student Marks Management</h2>

            {/* Student Dropdown */}
            <select
                value={studentId}
                onChange={handleStudentChange}
            >
                <option value="">Select Student</option>

                {students.map((student) => (
                    <option key={student.id} value={student.id}>
                        {student.name}
                    </option>
                ))}
            </select>

            {/* Add Marks Form */}
            {studentId && (
                <form onSubmit={addMarks}>

                    <input
                        type="text"
                        placeholder="Enter Subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        minLength={2}
                        required
                    />

                    <input
                        type="number"
                        placeholder="Enter Marks (0-100)"
                        value={score}
                        onChange={(e) => setScore(e.target.value)}
                        min="0"
                        max="100"
                        step="0.01"
                        required
                    />

                    <button type="submit" disabled={loading}>
                        {loading ? "Adding..." : "Add Marks"}
                    </button>

                </form>
            )}

            {/* Success and Error Message */}
            {message && (
                <p className="form-message">
                    {message}
                </p>
            )}

            {/* Marks Table */}
            <h3>Marks Records</h3>

            <table>
                <thead>
                    <tr>
                        <th>Subject</th>
                        <th>Marks</th>
                    </tr>
                </thead>

                <tbody>
                    {marks.length > 0 ? (
                        marks.map((mark) => (
                            <tr key={mark.id}>
                                <td>{mark.subject}</td>
                                <td>{mark.marks}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="2">
                                No marks records found
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

        </div>
    );
}

export default Marks;
