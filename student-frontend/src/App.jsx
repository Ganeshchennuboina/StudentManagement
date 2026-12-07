



import { useState } from "react";

import Navbar from "./components/Navbar";
import StudentForm from "./components/StudentForm";
import StudentList from "./pages/StudentList";
import Home from "./pages/Home";
import Marks from "./components/Marks";
import Dashboard from "./pages/Dashboard";
import StudentReport from "./pages/StudentReport";
import Attendance from "./components/Attendance";

import "./App.css";

function App() {

    const [page, setPage] = useState("home");

    return (
        <>
            <Navbar />

            <div className="navigation">

                <button onClick={() => setPage("home")}>
                    Home
                </button>

                <button onClick={() => setPage("dashboard")}>
                    Dashboard
                </button>

                <button onClick={() => setPage("add")}>
                    Add Student
                </button>

                <button onClick={() => setPage("students")}>
                    Student List
                </button>

                <button onClick={() => setPage("marks")}>
                    Marks
                </button>

                <button onClick={() => setPage("report")}>
                    Student Report
                </button>

                <button onClick={() => setPage("attendance")}>
                    Attendance
                </button>

            </div>

            {page === "home" && <Home />}

            {page === "dashboard" && <Dashboard />}

            {page === "add" && <StudentForm />}

            {page === "students" && <StudentList />}

            {page === "marks" && <Marks />}

            {page === "report" && <StudentReport />}

            {page === "attendance" && <Attendance />}

        </>
    );
}

export default App;
