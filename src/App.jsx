import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import AddApplication from "./pages/AddApplication";
import Applications from "./pages/Applications";
import EditApplication from "./pages/EditApplication";
import Interviews from "./pages/Interviews";
import AddInterview from "./pages/AddInterview";
import EditInterview from "./pages/EditInterview";
import Resumes from "./pages/Resumes";
import Reminders from "./pages/Reminders";
import Settings from "./pages/Settings";
import Register from "./pages/Register";

// Protected Route
function ProtectedRoute({ children }) {

  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function App() {

  return (
    <BrowserRouter>
      <Routes>

        {/* Public Route */}
        <Route path="/" element={<Login />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
        />

        <Route
          path="/add-application"
          element={<ProtectedRoute><AddApplication /></ProtectedRoute>}
        />

        <Route
          path="/applications"
          element={<ProtectedRoute><Applications /></ProtectedRoute>}
        />

        <Route
          path="/edit-application/:id"
          element={<ProtectedRoute><EditApplication /></ProtectedRoute>}
        />

        <Route
          path="/interviews"
          element={<ProtectedRoute><Interviews /></ProtectedRoute>}
        />

        <Route
          path="/add-interview"
          element={<ProtectedRoute><AddInterview /></ProtectedRoute>}
        />

        <Route
          path="/edit-interview/:id"
          element={<ProtectedRoute><EditInterview /></ProtectedRoute>}
        />

        <Route
          path="/resumes"
          element={<ProtectedRoute><Resumes /></ProtectedRoute>}
        />

        <Route
          path="/reminders"
          element={<ProtectedRoute><Reminders /></ProtectedRoute>}
        />

        <Route
          path="/settings"
          element={<ProtectedRoute><Settings /></ProtectedRoute>}
        />

        <Route path="/register" element={<Register />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;