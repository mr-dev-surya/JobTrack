import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import MainLayout from "./MainLayout";
import { Outlet } from "react-router-dom";

function Layout() {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div
      className="d-flex vh-100 overflow-hidden"
      style={{ backgroundColor: "#f8fafc" }}
    >
      {/* Left: Collapsible Dark Slate Sidebar */}
      <aside
        onClick={() => !isExpanded && setIsExpanded(true)}
        className="flex-shrink-0 overflow-hidden border-end"
        style={{
          width: isExpanded ? "250px" : "75px",
          backgroundColor: "#0f172a",
          transition: "width 0.25s ease",
          cursor: !isExpanded ? "pointer" : "default",
        }}
      >
        <Sidebar
          isExpanded={isExpanded}
          onToggle={(e) => {
            e.stopPropagation();
            setIsExpanded((prev) => !prev);
          }}
        />
      </aside>

      {/* Right: Header + Scrollable Main Content */}
      <div
        onClick={() => isExpanded && setIsExpanded(false)}
        className="d-flex flex-column flex-grow-1 overflow-hidden"
      >
        <header
          className="bg-white border-bottom px-4 py-2 shadow-sm flex-shrink-0"
          style={{ zIndex: 10 }}
        >
          <Header />
        </header>

        <main className="flex-grow-1 overflow-auto p-3 p-md-4">
          <MainLayout>
            <Outlet />
          </MainLayout>
        </main>
      </div>
    </div>
  );
}

export default Layout;
