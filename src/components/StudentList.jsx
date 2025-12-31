import AttendanceToggle from "./AttendanceToggle";
import api from "../api/axios";

const StudentList = ({ students, onUpdate }) => {

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this student?")) {
            return;
        }

        try {
            const response = await api.delete(`/api/students/${id}`);
            alert(response.data.message || "Student deleted successfully");
            onUpdate();
        } catch (err) {
            console.error("Delete error details:", {
                message: err.message,
                response: err.response?.data,
                status: err.response?.status
            });

            alert(err.response?.data?.message || "Failed to delete student");
        }
    };

    return (
        <div className="bg-white rounded shadow border">
            <table className="w-full border-collapse">
                <thead>
                    <tr className="bg-gray-100 text-left">
                        <th className="border px-4 py-2">Student Name</th>
                        <th className="border px-4 py-2">Roll No</th>
                        <th className="border px-4 py-2">Status</th>
                        <th className="border px-4 py-2 w-64">Actions</th>
                    </tr>
                </thead>

                <tbody>
                    {students.length === 0 ? (
                        <tr>
                            <td
                                colSpan="4"
                                className="text-center py-6 text-gray-500"
                            >
                                No students found
                            </td>
                        </tr>
                    ) : (
                        students.map((student) => (
                            <tr key={student._id} className="hover:bg-gray-50">
                                <td className="border px-4 py-2">
                                    {student.name}
                                </td>
                                <td className="border px-4 py-2">
                                    {student.rollNo}
                                </td>
                                <td className="border px-4 py-2">
                                    {student.isPresent ? (
                                        <span className="text-green-600 font-medium">
                                            Present
                                        </span>
                                    ) : (
                                        <span className="text-red-600 font-medium">
                                            Absent
                                        </span>
                                    )}
                                </td>
                                <td className="border px-4 py-2">
                                    <div className="flex gap-2">
                                        <AttendanceToggle
                                            student={student}
                                            onUpdate={onUpdate}
                                        />
                                        <button
                                            onClick={() => handleDelete(student._id)}
                                            className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm whitespace-nowrap"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default StudentList;