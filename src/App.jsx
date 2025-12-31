import { BrowserRouter, Routes, Route } from "react-router-dom";
import AddStudentPage from "./pages/AddStudentPage";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";

function App() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (!isLoggedIn) {
    return <Login onLogin={() => window.location.reload()} />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/add-student" element={<AddStudentPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
