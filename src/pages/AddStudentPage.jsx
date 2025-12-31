import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import Header from "../components/Header";

const AddStudentPage = () => {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [rollNo, setRollNo] = useState("");
    const [error, setError] = useState("");


    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            await api.post("/api/students", { name, rollNo });
            navigate("/"); 
        } catch (err) {
            setError(
                err.response?.data?.message || "Failed to add student"
            );
        }
    };


    return (
        <>
            <Header />

            <div className="min-h-[calc(100vh-64px)] flex items-center justify-center">
                <form
                    onSubmit={handleSubmit}
                    className="bg-white border rounded shadow p-8 w-96"
                >
                    <h2 className="text-xl font-semibold mb-6 text-center">
                        Add Student
                    </h2>

                    {error && (
                        <div className="mb-4 rounded bg-red-100 text-red-700 px-3 py-2 text-sm">
                            {error}
                        </div>
                    )}


                    <div className="mb-4">
                        <label className="block text-sm font-medium mb-1">
                            Student Name
                        </label>
                        <input
                            className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="Enter student name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-6">
                        <label className="block text-sm font-medium mb-1">
                            Roll No
                        </label>
                        <input
                            className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-blue-500 outline-none"
                            placeholder="Enter roll number"
                            value={rollNo}
                            onChange={(e) => setRollNo(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
                    >
                        Add Student
                    </button>
                </form>
            </div>
        </>
    );
};

export default AddStudentPage;
