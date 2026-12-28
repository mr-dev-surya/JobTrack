import NavItem from "../Components/NavItem";

function Sidebar() {
  const navitem = [
    { id: "1", title: "Dashboard", path: "/" },
    { id: "2", title: "Job Oppurtunities", path: "/jobOppurtunities" },
    { id: "3", title: "Applications", path: "/applications" },
    { id: "4", title: "Interviews", path: "/interviews" },
    { id: "5", title: "Follow-ups", path: "/follow-ups" },
    { id: "6", title: "Resumes", path: "/resumes" },
    { id: "7", title: "Preperations", path: "/preparations" },
    { id: "8", title: "Reports", path: "/reports" },
  ];
  return (
    <div className="border h-100 " style={{ background: "#122b57" }}>
      <nav>
        <ul className="list-unstyled ps-0">
          {navitem.map((item) => (
            <NavItem key={item.id} title={item.title} path={item.path} />
          ))}
        </ul>
      </nav>
    </div>
  );
}

export default Sidebar;
