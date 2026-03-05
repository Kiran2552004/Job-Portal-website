import { Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./contexts/AuthContext";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Jobs from "./pages/Jobs";
import JobDetail from "./pages/JobDetail";
import Profile from "./pages/Profile";

// Recruiter pages
import RecruiterDashboard from "./pages/recruiter/RecruiterDashboard";
import PostJob from "./pages/recruiter/PostJob";
import EditJob from "./pages/recruiter/EditJob";
import MyJobs from "./pages/recruiter/MyJobs";
import Applicants from "./pages/recruiter/Applicants";

// Seeker pages
import MyApplications from "./pages/seeker/MyApplications";

function App() {
  return (
    <AuthProvider>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            background: "#16162a",
            color: "#f1f5f9",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "12px",
            fontSize: "14px",
            fontWeight: "500",
          },
          success: {
            iconTheme: { primary: "#10b981", secondary: "#fff" },
          },
          error: {
            iconTheme: { primary: "#ef4444", secondary: "#fff" },
          },
        }}
      />
      <Navbar />
      <Routes>
        {/* Public */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetail />} />

        {/* Shared Protected */}
        <Route
          path="/profile"
          element={<ProtectedRoute><Profile /></ProtectedRoute>}
        />

        {/* Recruiter Protected */}
        <Route
          path="/recruiter/dashboard"
          element={<ProtectedRoute roles={["recruiter"]}><RecruiterDashboard /></ProtectedRoute>}
        />
        <Route
          path="/recruiter/post-job"
          element={<ProtectedRoute roles={["recruiter"]}><PostJob /></ProtectedRoute>}
        />
        <Route
          path="/recruiter/edit-job/:id"
          element={<ProtectedRoute roles={["recruiter"]}><EditJob /></ProtectedRoute>}
        />
        <Route
          path="/recruiter/my-jobs"
          element={<ProtectedRoute roles={["recruiter"]}><MyJobs /></ProtectedRoute>}
        />
        <Route
          path="/recruiter/jobs/:jobId/applicants"
          element={<ProtectedRoute roles={["recruiter"]}><Applicants /></ProtectedRoute>}
        />

        {/* Seeker Protected */}
        <Route
          path="/seeker/applications"
          element={<ProtectedRoute roles={["jobseeker"]}><MyApplications /></ProtectedRoute>}
        />

        {/* 404 redirect */}
        <Route path="*" element={<Home />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;
