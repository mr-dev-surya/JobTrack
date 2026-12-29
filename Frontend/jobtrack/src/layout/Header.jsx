import { useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Header() {
  const { logout } = useAuth();
  const location = useLocation();

  const getPageTitle = (pathname) => {
    switch (pathname) {
      case "/":
        return "Dashboard";
      case "/jobOppurtunities":
        return "Job Opportunities";
      case "/applications":
        return "Applications";
      case "/interviews":
        return "Interviews";
      case "/follow-ups":
        return "Follow-ups";
      case "/resumes":
        return "Resumes";
      case "/preparations":
        return "Preparations";
      case "/reports":
        return "Reports";
      default:
        return "Overview";
    }
  };

  return (
    <div className="d-flex justify-content-between align-items-center py-1">
      {/* Left: Active Page Title */}
      <div className="d-flex align-items-center gap-2">
        <button
          type="button"
          className="btn btn-light btn-sm border d-md-none"
          aria-label="Toggle sidebar"
        >
          <i className="bi bi-list fs-5"></i>
        </button>
        <h5 className="mb-0 fw-bold text-dark">
          {getPageTitle(location.pathname)}
        </h5>
      </div>

      {/* Right: Quick Actions & Logout */}
      <div className="d-flex align-items-center gap-3">
        {/* Notifications Bell (Optional) */}
        <button
          type="button"
          className="btn btn-light btn-sm rounded-circle border position-relative"
          title="Notifications"
        >
          <i className="bi bi-bell text-secondary"></i>
        </button>

        {/* Logout Button */}
        <button
          type="button"
          onClick={logout}
          className="btn btn-outline-danger btn-sm d-flex align-items-center gap-1 fw-semibold"
        >
          <i className="bi bi-box-arrow-right"></i>
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}

export default Header;
