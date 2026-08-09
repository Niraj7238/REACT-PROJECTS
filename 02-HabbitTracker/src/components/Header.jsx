import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Settings,
  Bell,
  Plus,
} from "lucide-react";

const Header = ({ onAddHabit }) => {
  return (
    <header className="header">
      <div>
        <h2>Good evening, NJ! 👋</h2>
        <p>Discipline today, success tomorrow.</p>
      </div>

      <div className="header-actions">
        <div className="month-selector">
          <ChevronLeft size={18} />

          <span>August 2026</span>

          <ChevronRight size={18} />
        </div>

        <button className="icon-btn">
          <CalendarDays size={18} />
        </button>

        <button className="icon-btn">
          <Settings size={18} />
        </button>

        <button className="icon-btn">
          <Bell size={18} />
        </button>

        <button className="add-btn" onClick={onAddHabit}>
          <Plus size={19} />
          Add Habit
        </button>
      </div>
    </header>
  );
};

export default Header;