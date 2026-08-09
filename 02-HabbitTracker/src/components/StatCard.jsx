const StatCard = ({
  icon,
  value,
  title,
  subtitle,
  className = "",
}) => {
  return (
    <div className={`stat-card ${className}`}>
      <div className="stat-icon">
        {icon}
      </div>

      <div className="stat-content">
        <h3>{value}</h3>
        <strong>{title}</strong>
        <p>{subtitle}</p>
      </div>
    </div>
  );
};

export default StatCard;