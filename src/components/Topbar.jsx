import { Search, Bell, CalendarDays, ChevronDown } from "lucide-react";

function Topbar() {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <div>
          <h2>Dashboard Overview</h2>
          <p>Welcome back! Here's what's happening at your school.</p>
        </div>
      </div>

      <div className="topbar-actions">
        <div className="search-box">
          <Search size={18} />
          <input type="text" placeholder="Search anything..." />
          <span>⌘ K</span>
        </div>

        <button className="notification-button">
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="topbar-date">
          <CalendarDays size={17} />
          <span>School Overview</span>
        </div>

        <button className="topbar-user">
          <div className="admin-avatar">HT</div>
          <ChevronDown size={16} />
        </button>
      </div>
    </header>
  );
}

export default Topbar;
