

import { useEffect, useState } from "react";
import StudentService from "../services/StudentService";
import AttendanceService from "../services/AttendanceService";

function Attendance() {

    const [students, setStudents] = useState([]);
    const [studentId, setStudentId] = useState("");
    const [attendanceDate, setAttendanceDate] = useState(
        new Date().toISOString().split("T")[0]
    );
    const [present, setPresent] = useState("true");
    const [attendance, setAttendance] = useState([]);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        loadStudents();
    }, []);

    // Load students
    const loadStudents = async () => {
        try {
            const response = await StudentService.getAllStudents();
            setStudents(response.data);
        } catch (error) {
            console.error(error);
            setMessage("Unable to load students!");
        }
    };

    // Load attendance
    const loadAttendance = async (id) => {
        try {
            const response = await AttendanceService.getAttendance(id);
            setAttendance(response.data);
        } catch (error) {
            console.error(error);
            setAttendance([]);
            setMessage("Unable to load attendance!");
        }
    };

    // Select student
    const handleStudentChange = (e) => {
        const id = e.target.value;

        setStudentId(id);
        setAttendance([]);
        setMessage("");

        if (id) {
            loadAttendance(id);
        }
    };

    // Save attendance
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        if (!studentId) {
            setMessage("Please select a student!");
            return;
        }

        try {
            setLoading(true);

            await AttendanceService.markAttendance(studentId, {
                attendanceDate: attendanceDate,
                present: present === "true"
            });

            setMessage("Attendance saved successfully!");

            await loadAttendance(studentId);

        } catch (error) {
            console.error(error);
            setMessage("Unable to save attendance!");
        } finally {
            setLoading(false);
        }
    };

    // Delete attendance
    const deleteAttendance = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this attendance?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await AttendanceService.deleteAttendance(id);

            setMessage("Attendance deleted successfully!");

            await loadAttendance(studentId);

        } catch (error) {
            console.error(error);
            setMessage("Unable to delete attendance!");
        }
    };

    // Attendance summary
    const totalDays = attendance.length;

    const presentDays = attendance.filter(
        (item) => item.present === true
    ).length;

    const absentDays = attendance.filter(
        (item) => item.present === false
    ).length;

    const attendancePercentage = totalDays > 0
        ? ((presentDays / totalDays) * 100).toFixed(2)
        : "0.00";

    return (
        <div className="form-container">

            <h2>Student Attendance Management</h2>

            {/* Student Selection */}
            <select
                value={studentId}
                onChange={handleStudentChange}
            >
                <option value="">Select Student</option>

                {students.map((student) => (
                    <option key={student.id} value={student.id}>
                        {student.name} - ID: {student.id}
                    </option>
                ))}
            </select>

            {studentId && (
                <>

                    {/* Attendance Form */}
                    <form onSubmit={handleSubmit}>

                        <h3>Mark Attendance</h3>

                        <label>Attendance Date</label>

                        <input
                            type="date"
                            value={attendanceDate}
                            onChange={(e) =>
                                setAttendanceDate(e.target.value)
                            }
                            required
                        />

                        <label>Attendance Status</label>

                        <select
                            value={present}
                            onChange={(e) =>
                                setPresent(e.target.value)
                            }
                        >
                            <option value="true">Present</option>
                            <option value="false">Absent</option>
                        </select>

                        <button type="submit" disabled={loading}>
                            {loading ? "Saving..." : "Save Attendance"}
                        </button>

                    </form>

                    {/* Attendance Summary */}
                    <h3>Attendance Summary</h3>

                    <div className="dashboard-container">

                        <div className="dashboard-card">
                            <h3>Total Days</h3>
                            <h2>{totalDays}</h2>
                        </div>

                        <div className="dashboard-card">
                            <h3>Present Days</h3>
                            <h2>{presentDays}</h2>
                        </div>

                        <div className="dashboard-card">
                            <h3>Absent Days</h3>
                            <h2>{absentDays}</h2>
                        </div>

                        <div className="dashboard-card">
                            <h3>Attendance Percentage</h3>
                            <h2>{attendancePercentage}%</h2>
                        </div>

                    </div>

                    {/* Attendance Table */}
                    <h3>Attendance Records</h3>

                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {attendance.length > 0 ? (

                                attendance.map((item) => (

                                    <tr key={item.id}>

                                        <td>{item.id}</td>

                                        <td>{item.attendanceDate}</td>

                                        <td>
                                            {item.present
                                                ? "Present"
                                                : "Absent"}
                                        </td>

                                        <td>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    deleteAttendance(item.id)
                                                }
                                            >
                                                Delete
                                            </button>
                                        </td>

                                    </tr>

                                ))

                            ) : (

                                <tr>
                                    <td colSpan="4">
                                        No attendance records found
                                    </td>
                                </tr>

                            )}
                        </tbody>
                    </table>

                </>
            )}

            {message && (
                <p className="form-message">{message}</p>
            )}

        </div>
    );
}

export default Attendance;
