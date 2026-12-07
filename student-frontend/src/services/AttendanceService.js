
import axios from "axios";

const API_URL = "http://localhost:8080/api/attendance";

class AttendanceService {

    markAttendance(studentId, attendance) {
        return axios.post(
            `${API_URL}/student/${studentId}`,
            attendance
        );
    }

    getAttendance(studentId) {
        return axios.get(
            `${API_URL}/student/${studentId}`
        );
    }

    getAllAttendance() {
        return axios.get(API_URL);
    }

    deleteAttendance(attendanceId) {
        return axios.delete(
            `${API_URL}/${attendanceId}`
        );
    }
}

export default new AttendanceService();
