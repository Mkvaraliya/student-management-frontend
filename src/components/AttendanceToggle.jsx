import api from "../api/axios";

const AttendanceToggle = ({ student, onUpdate }) => {
  const toggleAttendance = async () => {
    await api.put(`/api/students/${student._id}/attendance`, {
      isPresent: !student.isPresent,
    });
    onUpdate();
  };

  return (
    <button
      onClick={toggleAttendance}
      className={`px-3 py-1 rounded text-white text-sm ${
        student.isPresent
          ? "bg-red-500 hover:bg-red-600"
          : "bg-green-500 hover:bg-green-600"
      }`}
    >
      {student.isPresent ? "Mark Absent" : "Mark Present"}
    </button>
  );
};

export default AttendanceToggle;
