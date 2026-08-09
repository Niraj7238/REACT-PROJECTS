import { useEffect, useState } from "react";
import { CheckCircle, Flame, Activity, Target } from "lucide-react";

import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import StatCard from "./components/StatCard";
import HabitTable from "./components/HabitTable";
import HabitModal from "./components/HabitModal";
import ScoreGraph from "./components/ScoreGraph";
import ActivityHeatmap from "./components/ActivityHeatmap";

import { defaultHabits } from "./data/defaultHabits";

function App() {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem("habitflow-habits");

    return saved ? JSON.parse(saved) : defaultHabits;
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "habitflow-habits",
      JSON.stringify(habits)
    );
  }, [habits]);

  // Toggle daily status
  const toggleHabit = (habitId, day, status) => {
    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id !== habitId) return habit;

        return {
          ...habit,
          records: {
            ...habit.records,
            [day]: status,
          },
        };
      })
    );
  };

  // Add / Edit
  const saveHabit = (habit) => {
    setHabits((prev) => {
      const exists = prev.some((item) => item.id === habit.id);

      if (exists) {
        return prev.map((item) =>
          item.id === habit.id ? habit : item
        );
      }

      return [...prev, habit];
    });
  };

  // Delete
  const deleteHabit = (habitId) => {
    const habit = habits.find((item) => item.id === habitId);

    const confirmed = window.confirm(
      `Delete "${habit?.name}"?`
    );

    if (!confirmed) return;

    setHabits((prev) =>
      prev.filter((habit) => habit.id !== habitId)
    );
  };

  const openAddModal = () => {
    setEditingHabit(null);
    setModalOpen(true);
  };

  const openEditModal = (habit) => {
    setEditingHabit(habit);
    setModalOpen(true);
  };

  // Statistics
  const totalPossible = habits.length * 31;

  const completed = habits.reduce((total, habit) => {
    return (
      total +
      Object.values(habit.records || {}).filter(
        (value) => value === "done"
      ).length
    );
  }, 0);

  const overallScore =
    totalPossible > 0
      ? Math.round((completed / totalPossible) * 100)
      : 0;

  const totalMissed = habits.reduce((total, habit) => {
    return (
      total +
      Object.values(habit.records || {}).filter(
        (value) => value === "missed"
      ).length
    );
  }, 0);

  return (
    <div className="app">
      <Sidebar />

      <main className="main">
        <Header onAddHabit={openAddModal} />

        {/* Stats */}
        <section className="stats-grid">
          <StatCard
            icon="◔"
            value={`${overallScore}%`}
            title="Overall Score"
            subtitle="This Month"
            className="purple"
          />

          <StatCard
            icon={<CheckCircle size={24} />}
            value={completed}
            title="Completed Habits"
            subtitle="This Month"
            className="green"
          />

          <StatCard
            icon={<Flame size={25} />}
            value="12"
            title="Best Streak"
            subtitle="Days in a row"
            className="orange"
          />

          <StatCard
            icon={<Activity size={24} />}
            value={habits.length}
            title="Active Habits"
            subtitle="Currently tracking"
            className="blue"
          />

          <StatCard
            icon={<Target size={24} />}
            value={`${Math.max(
              0,
              100 - Math.round((totalMissed / totalPossible) * 100)
            )}%`}
            title="Goal Progress"
            subtitle="This Month"
            className="pink"
          />
        </section>

        {/* Tracker */}
        <HabitTable
          habits={habits}
          onToggle={toggleHabit}
          onEdit={openEditModal}
          onDelete={deleteHabit}
        />

        {/* Charts */}
        <section className="charts-grid">
          <ScoreGraph habits={habits} />

          <ActivityHeatmap habits={habits} />
        </section>

        <div className="motivation">
          <span>⭐</span>

          <p>
            Consistency is the key. Small efforts, big results.
          </p>

          <button>
            You've got this. 💪
          </button>
        </div>
      </main>

      <HabitModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onSave={saveHabit}
        editingHabit={editingHabit}
      />
    </div>
  );
}

export default App;