

import { useState, useEffect } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import StudentService from "../services/StudentService";

function StudentReport() {
    const [students, setStudents] = useState([]);
    const [studentId, setStudentId] = useState("");
    const [student, setStudent] = useState(null);
    const [marks, setMarks] = useState([]);
    const [message, setMessage] = useState("");

    useEffect(() => {
        loadStudents();
    }, []);

    const loadStudents = async () => {
        try {
            const response = await StudentService.getAllStudents();
            setStudents(response.data);
        } catch (error) {
            console.error(error);
            setMessage("Unable to load students!");
        }
    };

    const handleStudentChange = async (e) => {
        const id = e.target.value;

        setStudentId(id);
        setStudent(null);
        setMarks([]);
        setMessage("");

        if (!id) return;

        try {
            const studentResponse =
                await StudentService.getStudentById(id);

            const marksResponse =
                await StudentService.getMarks(id);

            setStudent(studentResponse.data);
            setMarks(marksResponse.data);
        } catch (error) {
            console.error(error);
            setMessage("Unable to load student report!");
        }
    };

    const totalMarks = marks.reduce(
        (total, mark) => total + Number(mark.marks || 0), 0
    );

    const averageMarks =
        marks.length > 0 ? totalMarks / marks.length : 0;

    const downloadPDF = () => {
        if (!student) return;

        const doc = new jsPDF();

        doc.setFontSize(18);
        doc.text("STUDENT ACADEMIC REPORT", 14, 20);

        doc.setFontSize(12);
        doc.text(`Student ID: ${student.id}`, 14, 35);
        doc.text(`Name: ${student.name}`, 14, 43);
        doc.text(`Email: ${student.email}`, 14, 51);
        doc.text(`Age: ${student.age}`, 14, 59);

        autoTable(doc, {
            startY: 70,
            head: [["Subject", "Marks"]],
            body: marks.map((mark) => [
                mark.subject,
                mark.marks
            ])
        });

        const finalY = doc.lastAutoTable?.finalY || 80;

        doc.text(`Total Subjects: ${marks.length}`, 14, finalY + 12);
        doc.text(`Total Marks: ${totalMarks}`, 14, finalY + 20);
        doc.text(
            `Average Marks: ${averageMarks.toFixed(2)}`,
            14,
            finalY + 28
        );

        doc.save(`Student_Report_${student.id}.pdf`);
    };

    return (
        <div className="form-container">

            <h2>Student Report</h2>

            <select
                value={studentId}
                onChange={handleStudentChange}
            >
                <option value="">Select Student</option>

                {students.map((s) => (
                    <option key={s.id} value={s.id}>
                        {s.name} - ID: {s.id}
                    </option>
                ))}
            </select>

            {message && <p>{message}</p>}

            {student && (
                <div>
                    <h3>Student Details</h3>

                    <p>ID: {student.id}</p>
                    <p>Name: {student.name}</p>
                    <p>Email: {student.email}</p>
                    <p>Age: {student.age}</p>

                    <h3>Subject Marks</h3>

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
                                        No marks available
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>

                    <h3>Academic Summary</h3>

                    <p>Total Subjects: {marks.length}</p>
                    <p>Total Marks: {totalMarks}</p>
                    <p>Average Marks: {averageMarks.toFixed(2)}</p>

                    <button onClick={downloadPDF}>
                        Download PDF
                    </button>
                </div>
            )}
        </div>
    );
}

export default StudentReport;
