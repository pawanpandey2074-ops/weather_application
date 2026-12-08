
function About() {

  return (
    <main className="about-container">

      <section className="about-heading">

        <span className="welcome-label">
          ABOUT OUR APPLICATION
        </span>

        <h1>About WeatherNow</h1>

        <p>
          WeatherNow is a simple and user-friendly weather
          application that helps people stay informed about
          weather conditions in different cities around the world.
        </p>

      </section>

      <section className="about-content">

        <h2>Our Purpose</h2>

        <p>
          The purpose of WeatherNow is to provide users with
          quick access to current weather information.
          Users can select a city and view its temperature,
          weather conditions, and humidity using live weather data.
        </p>

        <h2>Application Features</h2>

        <ul>
          <li>Live weather information from OpenWeatherMap.</li>
          <li>Weather information for multiple global cities.</li>
          <li>Celsius and Fahrenheit temperature options.</li>
          <li>Dark Mode and Light Mode support.</li>
          <li>Local Storage to remember user preferences.</li>
          <li>Responsive design for desktop and mobile devices.</li>
        </ul>

        <h2>Technology Used</h2>

        <p>
          WeatherNow is developed using React and JavaScript.
          React components organize the application into reusable
          sections, while React Router manages navigation.
          OpenWeatherMap provides live weather information through
          its REST API.
        </p>

      </section>

    </main>
  );

}

export default About;
