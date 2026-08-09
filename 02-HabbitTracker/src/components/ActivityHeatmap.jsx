const ActivityHeatmap = ({ habits }) => {
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  const getCount = (day) => {
    return habits.filter(
      (habit) => habit.records?.[day] === "done"
    ).length;
  };

  const getLevel = (count) => {
    if (count === 0) return "";
    if (count <= 2) return "level-1";
    if (count <= 4) return "level-2";
    if (count <= 6) return "level-3";

    return "level-4";
  };

  return (
    <section className="chart-card heatmap-card">
      <div className="chart-header">
        <div>
          <h2>Activity Heatmap</h2>
          <p>Darker = More Completed</p>
        </div>
      </div>

      <div className="heatmap">
        {days.map((day) => {
          const count = getCount(day);

          return (
            <div
              key={day}
              className={`heat-cell ${getLevel(count)}`}
              title={`${day} August: ${count} completed`}
            >
              {day}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ActivityHeatmap;