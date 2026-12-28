import { NavLink } from "react-router-dom";

function NavItem(props) {
  return (
    <div className="" style={{ marginBottom: "1px" }}>
      <NavLink
        to={props.path}
        end={props.path === "/"}
        className={({ isActive }) =>
          `d-block p-2 rounded text-white text-decoration-none nav-item-link ${
            isActive ? "bg-primary " : ""
          }`
        }
      >
        {props.title}
      </NavLink>
    </div>
  );
}

export default NavItem;
