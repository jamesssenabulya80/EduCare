import { NavLink } from "react-router-dom";

import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  UserCog,
  FileText,
  Settings,
  ShieldCheck,
  ChevronDown,
} from "lucide-react";

const navigation = [
  {
    title: "MAIN MENU",
    items: [
      { name: "Dashboard", icon: LayoutDashboard, path: "/" },
      { name: "Learners", icon: Users, path: "/learners" },
      { name: "Classes", icon: GraduationCap, path: "/classes" },
      { name: "Academics", icon: BookOpen, path: "/academics" },
      { name: "Attendance", icon: ClipboardCheck, path: "/attendance" },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      { name: "Teachers", icon: UserCog, path: "/teachers" },
      { name: "Staff", icon: Users, path: "/staff" },
      { name: "Discipline", icon: ShieldCheck, path: "/discipline" },
      { name: "Reports", icon: FileText, path: "/reports" },
    ],
  },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <GraduationCap size={25} />
        </div>

        <div>
          <h2>EduManage</h2>
          <span>School Administration</span>
        </div>
      </div>

      <div className="school-selector">
        <div className="school-avatar">S</div>

        <div className="school-info">
          <strong>Bright Future School</strong>
          <span>Primary Section</span>
        </div>

        <ChevronDown size={16} />
      </div>

      <nav className="sidebar-navigation">
        {navigation.map((section) => (
          <div className="nav-section" key={section.title}>
            <p className="nav-heading">{section.title}</p>

            {section.items.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  to={item.path}
                  key={item.name}
                  end={item.path === "/"}
                  className={({ isActive }) =>
                    `nav-item ${isActive ? "active" : ""}`
                  }
                >
                  <Icon size={19} strokeWidth={1.8} />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <NavLink to="/settings" className="nav-item">
          <Settings size={19} />
          <span>Settings</span>
        </NavLink>

        <div className="admin-profile">
          <div className="admin-avatar">HT</div>

          <div>
            <strong>Head Teacher</strong>
            <span>Administrator</span>
          </div>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
