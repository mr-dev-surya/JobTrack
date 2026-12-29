import NavItem from "../Components/NavItem";
import { useAuth } from "../context/AuthContext";
import profile from "/src/assets/profile.png";
import logo from "/src/assets/logo.png";

function Sidebar({ isExpanded, onToggle }) {
  const { user } = useAuth();

  const navitem = [
    { id: "1", title: "Dashboard", path: "/", icon: "bi-grid-1x2-fill" },
    {
      id: "2",
      title: "Job Opportunities",
      path: "/jobOppurtunities",
      icon: "bi-briefcase-fill",
      //<i class="bi bi-list-task"></i>
    },
    {
      id: "3",
      title: "Applications",
      path: "/applications",
      icon: "bi-file-earmark-check-fill",
    },
    {
      id: "4",
      title: "Interviews",
      path: "/interviews",
      icon: "bi bi-list-task",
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
      className="h-100 d-flex flex-column justify-content-between p-3"
      style={{ backgroundColor: "#0f172a" }}
    >
      {/* Top: Brand Logo + Collapse Button */}
      <div>
        <div
          className={`d-flex align-items-center pb-3 mb-3 border-bottom border-light border-opacity-10 ${
            isExpanded ? "justify-content-between" : "justify-content-center"
          }`}
        >
          <div className="d-flex align-items-center gap-2 overflow-hidden">
            <div
              className="d-flex align-items-center justify-content-center rounded-2 text-white flex-shrink-0"
              style={{ width: "36px", height: "36px" }}
            >
              <img src={logo} alt="" />
            </div>
            {isExpanded && (
              <span className="fs-5 fw-bold text-white text-nowrap">
                JobTrack
              </span>
            )}
          </div>

          {isExpanded && (
            <button
              type="button"
              onClick={onToggle}
              className="btn btn-sm btn-outline-light border-0"
              title="Collapse sidebar"
            >
              <i className="bi bi-chevron-left"></i>
            </button>
          )}
        </div>

        {/* Navigation List */}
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

      {/* Bottom: User Profile */}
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
