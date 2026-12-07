




import { useEffect, useState } from "react";
import StudentService from "../services/StudentService";

function StudentList() {
    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("id");
    const [sortOrder, setSortOrder] = useState("asc");
    const [page, setPage] = useState(1);
    const [message, setMessage] = useState("");

    const [editingId, setEditingId] = useState(null);

    const [student, setStudent] = useState({
        name: "",
        email: "",
        age: ""
    });

    const pageSize = 5;

    // Load all students
    useEffect(() => {
        loadStudents();
    }, []);

    const loadStudents = async () => {
        try {
            const response = await StudentService.getAllStudents();
            setStudents(response.data);
        } catch (error) {
            console.error("Error loading students:", error);
            setMessage("Unable to load students!");
        }
    };

    // Search by ID, name, email and age
    const filteredStudents = students.filter((s) => {
        const searchValue = search.toLowerCase().trim();

        return (
            String(s.id).toLowerCase().includes(searchValue) ||
            String(s.name).toLowerCase().includes(searchValue) ||
            String(s.email).toLowerCase().includes(searchValue) ||
            String(s.age).toLowerCase().includes(searchValue)
        );
    });

    // Sort students
    const sortedStudents = [...filteredStudents].sort((a, b) => {
        let result = 0;

        if (sortBy === "id") {
            result = Number(a.id) - Number(b.id);
        } else if (sortBy === "age") {
            result = Number(a.age) - Number(b.age);
        } else if (sortBy === "name") {
            result = String(a.name).localeCompare(String(b.name));
        }

        return sortOrder === "asc" ? result : -result;
    });

    // Pagination
    const totalPages = Math.max(
        1,
        Math.ceil(sortedStudents.length / pageSize)
    );

    const startIndex = (page - 1) * pageSize;

    const currentStudents = sortedStudents.slice(
        startIndex,
        startIndex + pageSize
    );

    // Reset page when searching or sorting
    useEffect(() => {
        setPage(1);
    }, [search, sortBy, sortOrder]);

    // Edit student
    const handleEdit = (s) => {
        setEditingId(s.id);

        setStudent({
            name: s.name,
            email: s.email,
            age: s.age
        });

        setMessage("");
    };

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setStudent((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // Update student
    const handleUpdate = async (e) => {
        e.preventDefault();

        if (student.name.trim().length < 3) {
            setMessage("Name must contain at least 3 characters!");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(student.email)) {
            setMessage("Please enter a valid email!");
            return;
        }

        const age = Number(student.age);

        if (!Number.isInteger(age) || age < 1 || age > 100) {
            setMessage("Age must be between 1 and 100!");
            return;
        }

        try {
            await StudentService.updateStudent(editingId, {
                name: student.name.trim(),
                email: student.email.trim(),
                age: age
            });

            setMessage("Student updated successfully!");
            setEditingId(null);

            setStudent({
                name: "",
                email: "",
                age: ""
            });

            await loadStudents();
        } catch (error) {
            console.error("Error updating student:", error);
            setMessage("Unable to update student!");
        }
    };

    // Cancel edit
    const handleCancel = () => {
        setEditingId(null);

        setStudent({
            name: "",
            email: "",
            age: ""
        });

        setMessage("");
    };

    // Delete student
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmDelete) {
            return;
        }

        try {
            await StudentService.deleteStudent(id);

            setMessage("Student deleted successfully!");

            const response = await StudentService.getAllStudents();
            setStudents(response.data);

            setEditingId(null);
        } catch (error) {
            console.error("Error deleting student:", error);
            setMessage("Unable to delete student!");
        }
    };

    return (
        <div className="form-container">

            <h2>Student List</h2>

            {/* Search */}
            <input
                type="text"
                placeholder="Search by ID, Name, Email or Age"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {/* Sorting */}
            <div className="sort-container">

                <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                >
                    <option value="id">Sort by ID</option>
                    <option value="name">Sort by Name</option>
                    <option value="age">Sort by Age</option>
                </select>

                <select
                    value={sortOrder}
                    onChange={(e) => setSortOrder(e.target.value)}
                >
                    <option value="asc">Ascending</option>
                    <option value="desc">Descending</option>
                </select>

            </div>

            {/* Message */}
            {message && <p className="form-message">{message}</p>}

            {/* Edit Form */}
            {editingId !== null && (
                <form onSubmit={handleUpdate}>

                    <h3>Update Student</h3>

                    <input
                        type="text"
                        name="name"
                        placeholder="Enter Name"
                        value={student.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={student.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="number"
                        name="age"
                        placeholder="Enter Age"
                        value={student.age}
                        onChange={handleChange}
                        min="1"
                        max="100"
                        required
                    />

                    <button type="submit">Update Student</button>

                    <button type="button" onClick={handleCancel}>
                        Cancel
                    </button>

                </form>
            )}

            {/* Student Table */}
            <table>

                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Age</th>
                        <th>Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {currentStudents.length > 0 ? (
                        currentStudents.map((s) => (
                            <tr key={s.id}>
                                <td>{s.id}</td>
                                <td>{s.name}</td>
                                <td>{s.email}</td>
                                <td>{s.age}</td>

                                <td>
                                    <button
                                        onClick={() => handleEdit(s)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(s.id)}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5">No students found</td>
                        </tr>
                    )}
                </tbody>

            </table>

            {/* Pagination */}
            <div className="pagination">

                <button
                    disabled={page === 1}
                    onClick={() => setPage((previous) => previous - 1)}
                >
                    Previous
                </button>

                <span>
                    Page {page} of {totalPages}
                </span>

                <button
                    disabled={page >= totalPages}
                    onClick={() => setPage((previous) => previous + 1)}
                >
                    Next
                </button>

            </div>

            <p>Total Students: {filteredStudents.length}</p>

        </div>
    );
}

export default StudentList;