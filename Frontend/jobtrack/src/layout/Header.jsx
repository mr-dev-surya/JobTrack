import profile from "/src/assets/profile.png";
import title from "../assets/head.png";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Header() {
  // Inside Header:
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Call this when the user clicks Logout.
  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };
  return (
    <div className="text-white d-flex align-items-center h-100 justify-content-between ">
      <h1
        className="ps-2 brand-title"
        style={{
          fontFamily: "Verdana, 'Times New Roman , Times, serif'",
          fontWeight: "500",
        }}
      >
        JobTrack
      </h1>
      {/* S:\learn\JobTrack\jobtrack\src\assets */}
      {/* <img 
    src="your-header-image.jpg" 
    alt="Header Banner" 
    class="w-100 h-100 object-fit-cover"
    style="object-position: center;"
  > */}
      {/* <img
        src={title}
        alt="Header Banner"
        className="  object-fit-cover"
        style={{ objectPosition: "center" }}
      /> */}

      <div className="d-flex align-items-center">
        <i className="bi bi-bell pe-3"></i>
        <div
          className="rounded rounded-5 border me-3 bg-white"
          style={{ width: "45px", height: "45px" }}
        >
          <img
            src={profile}
            alt="profile image"
            style={{ width: "45px", height: "45px" }}
          />
        </div>
        <h6>{user?.fullName}</h6>
        <button
          onClick={handleLogout}
          className="btn btn-warning text-black fw-bold"
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default Header;
