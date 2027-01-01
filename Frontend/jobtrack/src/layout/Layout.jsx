import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import MainLayout from "./MainLayout";
import { Outlet } from "react-router-dom";

function Layout() {
  // Controls whether the sidebar is expanded or collapsed.
  const [isExpanded, setIsExpanded] = useState(false);

  // Toggle sidebar only through its dedicated arrow button.
  const handleSidebarToggle = (e) => {
    e.stopPropagation();
    setIsExpanded((prev) => !prev);
  };

  return (
    <div
      className="d-flex vh-100 overflow-hidden"
      style={{ backgroundColor: "#f8fafc" }}
    >
      {/* Sidebar with fixed collapsed and expanded widths. */}
      <aside
        className="flex-shrink-0 overflow-hidden border-end"
        style={{
          width: isExpanded ? "250px" : "75px",
          backgroundColor: "#0f172a",
          transition: "width 0.25s ease",
        }}
      >
        <Sidebar isExpanded={isExpanded} onToggle={handleSidebarToggle} />
      </aside>

      {/* Main application content. */}
      <div className="d-flex flex-column flex-grow-1 overflow-hidden">
        <header
          className="bg-white border-bottom px-4 py-2 shadow-sm flex-shrink-0"
          style={{ zIndex: 10 }}
        >
          <Header />
        </header>

        <main className="flex-grow-1 overflow-auto p-3 p-md-2">
          <MainLayout>
            <Outlet />
          </MainLayout>
        </main>
      </div>
    </div>
  );
}

export default Layout;
