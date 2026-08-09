import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const ScoreGraph = ({ habits }) => {
  const data = Array.from({ length: 31 }, (_, index) => {
    const day = index + 1;

    let completed = 0;

    habits.forEach((habit) => {
      if (habit.records?.[day] === "done") {
        completed++;
      }
    });

    const score =
      habits.length > 0
        ? Math.round((completed / habits.length) * 100)
        : 0;

    return {
      day,
      score,
    };
  });

  const average =
    data.reduce((sum, item) => sum + item.score, 0) / data.length;

  return (
    <section className="chart-card">
      <div className="chart-header">
        <div>
          <h2>Score Graph</h2>
          <p>Daily success percentage</p>
        </div>

        <span className="average">
          Average {Math.round(average)}% ↗
        </span>
      </div>

      <div className="chart">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" opacity={0.1} />

            <XAxis dataKey="day" />

            <YAxis domain={[0, 100]} />

            <Tooltip />

            <Line
              type="monotone"
              dataKey="score"
              stroke="#8b5cf6"
              strokeWidth={3}
              dot={{
                r: 3,
              }}
              activeDot={{
                r: 6,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
};

export default ScoreGraph;