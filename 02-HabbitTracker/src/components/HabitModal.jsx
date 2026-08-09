import { useEffect, useState } from "react";
import { X } from "lucide-react";

const icons = ["🧘", "💧", "💻", "🚀", "⚡", "📖", "🎯", "🌙", "🤖", "🏃"];

const HabitModal = ({
  isOpen,
  onClose,
  onSave,
  editingHabit,
}) => {
  const [name, setName] = useState("");
  const [time, setTime] = useState("");
  const [icon, setIcon] = useState("🎯");

  useEffect(() => {
    if (editingHabit) {
      setName(editingHabit.name);
      setTime(editingHabit.time);
      setIcon(editingHabit.icon);
    } else {
      setName("");
      setTime("");
      setIcon("🎯");
    }
  }, [editingHabit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) return;

    onSave({
      id: editingHabit?.id || Date.now(),
      name,
      time,
      icon,
      records: editingHabit?.records || {},
    });

    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <div>
            <h2>{editingHabit ? "Edit Habit" : "Add New Habit"}</h2>
            <p>Build your daily routine.</p>
          </div>

          <button className="close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Habit Name</label>

          <input
            type="text"
            placeholder="e.g. System Design"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label>Time / Protocol</label>

          <input
            type="text"
            placeholder="e.g. 9:00 PM - 10:00 PM"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

          <label>Choose Icon</label>

          <div className="icon-picker">
            {icons.map((item) => (
              <button
                type="button"
                key={item}
                className={icon === item ? "selected-icon" : ""}
                onClick={() => setIcon(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-btn"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="save-btn">
              {editingHabit ? "Save Changes" : "Add Habit"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default HabitModal;