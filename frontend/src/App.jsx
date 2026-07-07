import { Navigate, Route, Routes } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import StudentDetailsPage from "./pages/StudentDetailsPage";
import LetterPage from "./pages/LetterPage";
import ConfirmationPage from "./pages/ConfirmationPage";
import ClosingPage from "./pages/ClosingPage";
import AdminLoginPage from "./pages/admin/AdminLoginPage";
import AdminDashboardPage from "./pages/admin/AdminDashboardPage";
import ViewLetterPage from "./pages/admin/ViewLetterPage";
import { isAuthenticated } from "./api/auth";

function PrivateRoute({ children }) {
  if (!isAuthenticated()) {
    return <Navigate to="/admin/login" replace />;
  }
  return children;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/student-details" element={<StudentDetailsPage />} />
      <Route path="/write-letter" element={<LetterPage />} />
      <Route path="/confirmation" element={<ConfirmationPage />} />
      <Route path="/closing" element={<ClosingPage />} />

      <Route path="/admin/login" element={<AdminLoginPage />} />
      <Route
        path="/admin/dashboard"
        element={
          <PrivateRoute>
            <AdminDashboardPage />
          </PrivateRoute>
        }
      />
      <Route
        path="/admin/letters/:id"
        element={
          <PrivateRoute>
            <ViewLetterPage />
          </PrivateRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
