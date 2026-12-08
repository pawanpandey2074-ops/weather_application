
import WeatherMetric from './WeatherMetric.jsx';

function WeatherCard({
  city,
  temperature,
  condition,
  icon,
  humidity,
  unit
}) {
  return (
    <section className="weather-card">

      <div className="weather-card-header">
        <div>
          <p className="weather-location-label">
            CURRENT WEATHER
          </p>

          <h2>{city}</h2>
        </div>

        <div className="weather-condition-icon">
          {icon}
        </div>
      </div>

      <div className="weather-main-information">

        <h1 className="weather-temperature">
          {temperature}°
          {unit === 'metric' ? 'C' : 'F'}
        </h1>

        <p className="weather-condition">
          {condition}
        </p>

      </div>

      <div className="weather-card-divider"></div>

      <div className="weather-metrics">

        <WeatherMetric
          icon="💧"
          label="Humidity"
          value={`${humidity}%`}
        />

      </div>

    </section>
  );
}

export default WeatherCard;
