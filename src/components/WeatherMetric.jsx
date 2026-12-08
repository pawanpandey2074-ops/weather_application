
function WeatherMetric({ icon, label, value }) {
  return (
    <div className="weather-metric">

      <div className="metric-icon">
        {icon}
      </div>

      <div className="metric-information">
        <p className="metric-label">
          {label}
        </p>

        <h3 className="metric-value">
          {value}
        </h3>
      </div>

    </div>
  );
}

export default WeatherMetric;
