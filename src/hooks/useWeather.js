
import { useState, useEffect } from 'react';

import { getWeatherByCity } from '../services/weatherService.js';

function useWeather(city, unit) {

  // Store weather information
  const [weather, setWeather] = useState(null);

  // Track whether weather information is loading
  const [loading, setLoading] = useState(true);

  // Store an error message if something goes wrong
  const [error, setError] = useState('');

  useEffect(() => {

    let ignore = false;

    async function fetchWeather() {

      try {

        setLoading(true);
        setError('');

        const weatherData = await getWeatherByCity(city, unit);

        if (!ignore) {
          setWeather(weatherData);
        }

      } catch (err) {

        if (!ignore) {
          setError(err.message);
        }

      } finally {

        if (!ignore) {
          setLoading(false);
        }

      }

    }

    fetchWeather();

    // Prevent outdated requests from updating the component
    return () => {
      ignore = true;
    };

  }, [city, unit]);

  return {
    weather,
    loading,
    error
  };

}

export default useWeather;
