import Header from "./Header";
import Sidebar from "./Sidebar";
import MainLayout from "./MainLayout";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <div className="parent-container d-flex flex-column vh-100 overflow-hidden ">
      <div className="h-8 " style={{ background: "#122b57" }}>
        {/* background: "rgb(67, 4, 140)" */}
        <Header />
      </div>
      <div className="d-flex flex-grow-1 overflow-hidden">
        <div className="flex-shrink-0 overflow-auto">
          <Sidebar />
        </div>

        {/* MainLayout scrolls cleanly within the remaining space */}
        <div className="flex-grow-1 overflow-auto">
          <MainLayout>
            <Outlet />
          </MainLayout>
        </div>
      </div>
    </div>
  );
}

export default Layout;
