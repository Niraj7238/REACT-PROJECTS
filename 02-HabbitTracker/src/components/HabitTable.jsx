import { MoreVertical, Check, X } from "lucide-react";
import { useState } from "react";

const days = Array.from({ length: 31 }, (_, i) => i + 1);

const HabitTable = ({
  habits,
  onToggle,
  onEdit,
  onDelete,
}) => {
  const [openMenu, setOpenMenu] = useState(null);

  const getStatus = (habit, day) => {
    return habit.records?.[day] || "none";
  };

  const handleClick = (habit, day) => {
    const current = getStatus(habit, day);

    let next = "done";

    if (current === "done") {
      next = "missed";
    } else if (current === "missed") {
      next = "none";
    }

    onToggle(habit.id, day, next);
  };

  return (
    <section className="tracker-card">
      <div className="section-header">
        <div>
          <h2>Monthly Habit Tracker</h2>
          <p>Track your consistency every day.</p>
        </div>

        <div className="legend">
          <span>
            <b className="done-dot">✓</b> Done
          </span>

          <span>
            <b className="missed-dot">×</b> Missed
          </span>

          <span>
            <b className="none-dot">○</b> Not Set
          </span>
        </div>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th className="habit-column">
                HABITS / PROTOCOLS
              </th>

              {days.map((day) => (
                <th key={day}>{day}</th>
              ))}
            </tr>
          </thead>

          <tbody>
            {habits.map((habit) => (
              <tr key={habit.id}>
                <td className="habit-info">
                  <div className="habit-icon">
                    {habit.icon}
                  </div>

                  <div className="habit-details">
                    <strong>{habit.name}</strong>
                    <small>{habit.time}</small>
                  </div>

                  <div className="habit-menu">
                    <button
                      onClick={() =>
                        setOpenMenu(
                          openMenu === habit.id ? null : habit.id
                        )
                      }
                    >
                      <MoreVertical size={17} />
                    </button>

                    {openMenu === habit.id && (
                      <div className="dropdown">
                        <button
                          onClick={() => {
                            onEdit(habit);
                            setOpenMenu(null);
                          }}
                        >
                          ✏️ Edit
                        </button>

                        <button
                          className="delete-option"
                          onClick={() => {
                            onDelete(habit.id);
                            setOpenMenu(null);
                          }}
                        >
                          🗑️ Delete
                        </button>
                      </div>
                    )}
                  </div>
                </td>

                {days.map((day) => {
                  const status = getStatus(habit, day);

                  return (
                    <td key={day}>
                      <button
                        className={`status-btn ${status}`}
                        onClick={() => handleClick(habit, day)}
                      >
                        {status === "done" && (
                          <Check size={12} />
                        )}

                        {status === "missed" && (
                          <X size={12} />
                        )}

                        {status === "none" && "○"}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
};

export default HabitTable;