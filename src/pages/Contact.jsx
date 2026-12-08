
function Contact() {

  return (
    <main className="contact-container">

      <section className="contact-heading">

        <span className="welcome-label">
          GET IN TOUCH
        </span>

        <h1>Contact Us</h1>

        <p>
          Have questions or feedback about WeatherNow?
          You can reach us using the contact information below.
        </p>

      </section>

      <section className="contact-content">

        <div className="contact-information">

          <h2>Contact Information</h2>

          <p>
            We welcome your questions, suggestions, and feedback
            about our weather application.
          </p>

          <div className="contact-item">
            <span>✉</span>
            <div>
              <h3>Email</h3>
              <p>support@weathernow.com</p>
            </div>
          </div>

          <div className="contact-item">
            <span>🌐</span>
            <div>
              <h3>Application</h3>
              <p>WeatherNow Weather Dashboard</p>
            </div>
          </div>

          <div className="contact-item">
            <span>📍</span>
            <div>
              <h3>Location</h3>
              <p>Available worldwide</p>
            </div>
          </div>

        </div>

      </section>

    </main>
  );

}

export default Contact;
