
import { useState, useEffect } from 'react';

import CitySelector from '../components/CitySelector.jsx';
import UnitToggle from '../components/UnitToggle.jsx';
import WeatherCard from '../components/WeatherCard.jsx';
import Loading from '../components/Loading.jsx';

import useWeather from '../hooks/useWeather.js';

import {
  getSavedUnit,
  saveUnit
} from '../utils/storage.js';

function Home() {

  // Store the selected city
  const [selectedCity, setSelectedCity] = useState('Kathmandu');

  // Load the previously saved temperature unit
  const [unit, setUnit] = useState(() => getSavedUnit());

  // Save the temperature unit whenever it changes
  useEffect(() => {
    saveUnit(unit);
  }, [unit]);

  // Get live weather information
  const { weather, loading, error } = useWeather(
    selectedCity,
    unit
  );

  return (
    <main className="home-container">

      <div className="home-heading">

        <span className="welcome-label">
          WEATHER DASHBOARD
        </span>

        <h1>Weather Dashboard</h1>

        <p>
          Stay updated with weather conditions around the world.
        </p>

      </div>

      <section className="weather-controls">

        <CitySelector
          selectedCity={selectedCity}
          onCityChange={setSelectedCity}
        />

        <UnitToggle
          unit={unit}
          onUnitChange={setUnit}
        />

      </section>

      {loading && <Loading />}

      {!loading && error && (
        <div className="weather-error">

          <h3>Unable to Load Weather</h3>

          <p>{error}</p>

          <p>
            Please check your internet connection or try again later.
          </p>

        </div>
      )}

      {!loading && !error && weather && (
        <WeatherCard
          city={weather.city}
          temperature={weather.temperature}
          condition={weather.condition}
          icon={weather.icon}
          humidity={weather.humidity}
          unit={unit}
        />
      )}

    </main>
  );
}

export default Home;
