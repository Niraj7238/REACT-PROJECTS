import {
  LayoutDashboard,
  Target,
  CalendarDays,
  BarChart3,
  Flame,
  Trophy,
  FileText,
  Settings,
  Moon,
} from "lucide-react";

const Sidebar = () => {
  const menu = [
    { icon: LayoutDashboard, label: "Overview" },
    { icon: Target, label: "Habits" },
    { icon: CalendarDays, label: "Calendar" },
    { icon: BarChart3, label: "Analytics" },
    { icon: Flame, label: "Streaks" },
    { icon: Trophy, label: "Achievements" },
    { icon: FileText, label: "Notes" },
  ];

  return (
    <aside className="sidebar">
      <div className="brand">
        <h1>HABIT<span>FLOW</span></h1>
        <p>Build. Track. Become.</p>
      </div>

      <nav>
        {menu.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              className={`nav-item ${index === 0 ? "active" : ""}`}
              key={item.label}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </div>
          );
        })}
      </nav>

      <div className="sidebar-bottom">
        <div className="theme-selector">
          <Moon size={17} />
          <span>Dark</span>
          <span>⌄</span>
        </div>

        <div className="profile-card">
          <div className="avatar">N</div>

          <div>
            <strong>NJ</strong>
            <p>Keep going! 🚀</p>
          </div>

          <span className="pro">PRO</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;