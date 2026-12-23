import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  ClipboardCheck,
  CalendarDays,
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
      { name: "Dashboard", icon: LayoutDashboard },
      { name: "Learners", icon: Users },
      { name: "Classes", icon: GraduationCap },
      { name: "Academics", icon: BookOpen },
      { name: "Attendance", icon: ClipboardCheck },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      { name: "Teachers", icon: UserCog },
      { name: "Staff", icon: Users },
      { name: "Discipline", icon: ShieldCheck },
      { name: "Reports", icon: FileText },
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
                <a
                  href="#"
                  key={item.name}
                  className={`nav-item ${
                    item.name === "Dashboard" ? "active" : ""
                  }`}
                  onClick={(event) => event.preventDefault()}
                >
                  <Icon size={19} strokeWidth={1.8} />
                  <span>{item.name}</span>
                </a>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <a
          href="#"
          className="nav-item"
          onClick={(event) => event.preventDefault()}
        >
          <Settings size={19} />
          <span>Settings</span>
        </a>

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
