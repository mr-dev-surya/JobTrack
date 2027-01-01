import NavItem from "../Components/NavItem";
import { useAuth } from "../context/AuthContext";
import profile from "/src/assets/profile.png";
import logo from "/src/assets/logo.png";

function Sidebar({ isExpanded, onToggle }) {
  const { user } = useAuth();

  // Navigation menu items.
  const navitem = [
    { id: "1", title: "Dashboard", path: "/", icon: "bi-grid-1x2-fill" },
    {
      id: "2",
      title: "Job Opportunities",
      path: "/jobOppurtunities",
      icon: "bi-briefcase-fill",
    },
    // { id: "3", title: "Applications", path: "/applications", icon: "bi-file-earmark-check-fill" },
    {
      id: "4",
      title: "Interviews",
      path: "/interviews",
      icon: "bi-person-workspace",
    },
    { id: "5", title: "Follow-ups", path: "/follow-ups", icon: "bi-bell-fill" },
    {
      id: "6",
      title: "Resumes",
      path: "/resumes",
      icon: "bi-file-person-fill",
    },
    {
      id: "7",
      title: "Preparations",
      path: "/preparations",
      icon: "bi-journal-code",
    },
    { id: "8", title: "Reports", path: "/reports", icon: "bi-bar-chart-fill" },
  ];

  return (
    <div
      className="h-100 d-flex flex-column justify-content-between"
      style={{ backgroundColor: "#0f172a", padding: "12px" }}
    >
      {/* Top section: Logo and toggle button. */}
      <div>
        <div
          className={`d-flex align-items-center pb-3 mb-3 border-bottom border-light border-opacity-10 ${
            isExpanded ? "justify-content-between" : "justify-content-center"
          }`}
        >
          {/* Keep the logo visible in both sidebar states. */}
          <div
            className="d-flex align-items-center justify-content-center flex-shrink-0"
            style={{ width: "42px", height: "42px" }}
          >
            <img
              src={logo}
              alt="JobTrack logo"
              style={{ width: "100%", height: "100%", objectFit: "contain" }}
            />
          </div>

          {/* Show the brand name only when expanded. */}
          {isExpanded && (
            <span className="fs-5 fw-bold text-white text-nowrap ms-2 me-auto">
              JobTrack
            </span>
          )}

          {/* Toggle button stays separate from the logo. */}
          <button
            type="button"
            onClick={onToggle}
            className={`btn btn-sm text-white border-0 flex-shrink-0 ${
              isExpanded ? "" : "mt-2"
            }`}
            title={isExpanded ? "Collapse sidebar" : "Expand sidebar"}
            style={{
              width: "32px",
              height: "32px",
              padding: 0,
            }}
          >
            <i
              className={`bi ${
                isExpanded ? "bi-chevron-left" : "bi-chevron-right"
              }`}
            ></i>
          </button>
        </div>

        {/* Navigation menu. */}
        <nav>
          <ul className="list-unstyled ps-0 mb-0">
            {navitem.map((item) => (
              <NavItem
                key={item.id}
                title={item.title}
                path={item.path}
                icon={item.icon}
                isExpanded={isExpanded}
              />
            ))}
          </ul>
        </nav>
      </div>

      {/* Bottom section: User profile. */}
      <div
        className={`d-flex align-items-center pt-3 border-top border-light border-opacity-10 ${
          !isExpanded ? "justify-content-center" : ""
        }`}
      >
        <div
          className="rounded-circle border border-white bg-white overflow-hidden flex-shrink-0"
          style={{ width: "40px", height: "40px" }}
        >
          <img
            src={profile}
            alt="profile"
            className="w-100 h-100"
            style={{ objectFit: "cover" }}
          />
        </div>

        {isExpanded && (
          <div className="ms-2 overflow-hidden">
            <h6 className="mb-0 text-white text-truncate">{user?.fullName}</h6>
          </div>
        )}
      </div>
    </div>
  );
}

export default Sidebar;
