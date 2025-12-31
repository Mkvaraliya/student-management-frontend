import { useEffect, useState } from "react";
import api from "../api/axios";
import { Link } from "react-router-dom";
import Header from "../components/Header";
import StudentList from "../components/StudentList";
import AttendanceSummary from "../components/AttendanceSummary";

const Dashboard = () => {
  const [students, setStudents] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const fetchStudents = async () => {
    const res = await api.get("/api/students");
    setStudents(res.data.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <>
      <Header />

      <div className="max-w-6xl mx-auto px-6 py-6">
        {/* Title */}
        <h2 className="text-2xl font-semibold text-center mb-6">
          Students List
        </h2>

    {/* Add Student Button */}
<div className="mb-4">
  <Link
    to="/add-student"
    className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded shadow"
  >
    Add Student
  </Link>
</div>



        {/* Student Table */}
        <StudentList students={students} onUpdate={fetchStudents} />

        {/* Summary */}
        <div className="mt-6">
          <AttendanceSummary students={students} />
        </div>
      </div>
    </>
  );
};

export default Dashboard;
