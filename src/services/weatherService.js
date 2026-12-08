
const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

// Select an icon based on the weather condition
function getWeatherIcon(condition) {
  const weatherIcons = {
    Clear: '☀️',
    Clouds: '☁️',
    Rain: '🌧️',
    Drizzle: '🌦️',
    Thunderstorm: '⛈️',
    Snow: '❄️',
    Mist: '🌫️',
    Smoke: '🌫️',
    Haze: '🌫️',
    Dust: '🌫️',
    Fog: '🌫️',
    Sand: '🌫️',
    Ash: '🌫️',
    Squall: '💨',
    Tornado: '🌪️'
  };

  return weatherIcons[condition] || '🌤️';
}

// Fetch weather information for a selected city
export async function getWeatherByCity(city, unit) {

  if (!API_KEY) {
    throw new Error(
      'API key is missing. Please check your .env file.'
    );
  }

  const parameters = new URLSearchParams({
    q: city,
    appid: API_KEY,
    units: unit
  });

  const url = `${BASE_URL}?${parameters.toString()}`;

  const response = await fetch(url);

  const data = await response.json();

  // Check whether the API request was successful
  if (!response.ok) {
    throw new Error(
      data.message || 'Unable to retrieve weather information.'
    );
  }

  // Return only the information our application needs
  return {
    city: data.name,
    temperature: Math.round(data.main.temp),
    condition: data.weather[0].description,
    icon: getWeatherIcon(data.weather[0].main),
    humidity: data.main.humidity
  };
}
