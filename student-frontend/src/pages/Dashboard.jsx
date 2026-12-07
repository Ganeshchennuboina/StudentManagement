import { useEffect, useState } from "react";
import StudentService from "../services/StudentService";

function Dashboard() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const response = await StudentService.getAllStudents();
      setStudents(response.data);
    } catch (error) {
      console.error("Error loading dashboard:", error);
    } finally {
      setLoading(false);
    }
  };

  const totalStudents = students.length;

  const allMarks = students.flatMap(student => student.marks || []);

  const totalRecords = allMarks.length;

  const averageMarks =
    totalRecords > 0
      ? (
          allMarks.reduce((total, item) => total + item.marks, 0) /
          totalRecords
        ).toFixed(2)
      : 0;

  if (loading) {
    return <h2>Loading Dashboard...</h2>;
  }

  return (
    <div className="dashboard">
      <h2>Student Dashboard</h2>

      <div className="dashboard-cards">
        <div className="dashboard-card">
          <h3>Total Students</h3>
          <h1>{totalStudents}</h1>
        </div>

        <div className="dashboard-card">
          <h3>Total Marks Records</h3>
          <h1>{totalRecords}</h1>
        </div>

        <div className="dashboard-card">
          <h3>Average Marks</h3>
          <h1>{averageMarks}</h1>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;