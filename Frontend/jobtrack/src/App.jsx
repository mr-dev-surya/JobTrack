import { Route, Routes } from "react-router-dom";
import "./App.css";

import Layout from "./layout/Layout";
import Dashboard from "./pages/Dashboard";
import JobOppurtunities from "./pages/JobOppurtunities";
import Applications from "./pages/Applications";
import Interviews from "./pages/Interviews";
import FollowUps from "./pages/FollowUps";
import Resumes from "./pages/Resumes";
import Preparations from "./pages/Preparations";
import Reports from "./pages/Reports";
import NotFound from "./pages/NotFound";
import AuthForm from "./Components/auth/AuthForm";
import ProtectedRoute from "./Components/auth/ProtectedRoute";

function App() {
  return (
    <>
      <Routes>
        {/* Authentication pages share the same component. */}
        <Route path="/login" element={<AuthForm />} />
        <Route path="/register" element={<AuthForm />} />
        <Route element={<ProtectedRoute />}>
          <Route element={<Layout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/jobOppurtunities" element={<JobOppurtunities />} />
            <Route path="/applications" element={<Applications />} />
            <Route path="/interviews" element={<Interviews />} />
            <Route path="/follow-ups" element={<FollowUps />} />
            <Route path="/resumes" element={<Resumes />} />
            <Route path="/preparations" element={<Preparations />} />
            <Route path="/reports" element={<Reports />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
