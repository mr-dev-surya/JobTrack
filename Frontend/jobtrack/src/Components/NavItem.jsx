import { NavLink } from "react-router-dom";

function NavItem({ title, path, icon, isExpanded }) {
  return (
    <li className="mb-2">
      <NavLink
        to={path}
        title={!isExpanded ? title : ""}
        className={({ isActive }) =>
          `d-flex align-items-center text-decoration-none rounded-2 py-2 ${
            isExpanded ? "px-3 gap-3" : "justify-content-center px-0"
          } ${
            isActive
              ? "bg-primary text-white fw-semibold"
              : "text-light text-opacity-75"
          }`
        }
      >
        <i className={`bi ${icon} fs-5`}></i>
        {isExpanded && <span className="text-nowrap">{title}</span>}
      </NavLink>
    </li>
  );
}

export default NavItem;
