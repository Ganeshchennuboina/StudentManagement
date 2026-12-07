
import axios from "axios";

const API_URL = "http://localhost:8080/api/students";

class StudentService {

    getAllStudents() {
        return axios.get(API_URL);
    }

    getStudentById(id) {
        return axios.get(`${API_URL}/${id}`);
    }

    addStudent(student) {
        return axios.post(API_URL, student);
    }

    updateStudent(id, student) {
        return axios.put(`${API_URL}/${id}`, student);
    }

    deleteStudent(id) {
        return axios.delete(`${API_URL}/${id}`);
    }

    addMarks(id, marks) {
        return axios.post(`${API_URL}/${id}/marks`, marks);
    }

    getMarks(id) {
        return axios.get(`${API_URL}/${id}/marks`);
    }
}

export default new StudentService();
