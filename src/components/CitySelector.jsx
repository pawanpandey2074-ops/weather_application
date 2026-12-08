
function CitySelector({ selectedCity, onCityChange }) {

  const cities = [
    { name: 'Kathmandu', country: 'Nepal' },
    { name: 'London', country: 'United Kingdom' },
    { name: 'New York', country: 'United States' },
    { name: 'Tokyo', country: 'Japan' },
    { name: 'Sydney', country: 'Australia' },
    { name: 'Dubai', country: 'United Arab Emirates' }
  ];

  return (
    <div className="city-selector">

      <label htmlFor="city">
        Choose your city
      </label>

      <select
        id="city"
        value={selectedCity}
        onChange={(event) => onCityChange(event.target.value)}
      >
        {cities.map((city) => (
          <option key={city.name} value={city.name}>
            {city.name}, {city.country}
          </option>
        ))}
      </select>

    </div>
  );
}

export default CitySelector;
