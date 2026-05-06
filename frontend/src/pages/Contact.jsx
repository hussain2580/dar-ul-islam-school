function Contact() {
  return (
    <div className="page-section">
      <div className="page-grid">
        <div className="card">
          <h2>Contact Us</h2>
          <p className="section-text">Reach the school office for admissions, fee support, or general inquiries.</p>
          <div className="card">
            <h3>Address</h3>
            <p>Dar Ul Islam School, Saidpur</p>
            <p>Faith, Unity, Discipline</p>
          </div>
        </div>
        <div className="card">
          <h3>Map</h3>
          <p>School location can be added here with a Google Maps embed or address directions.</p>
        </div>
      </div>

      <section className="page-section">
        <h3>Send an Inquiry</h3>
        <form className="contact-form">
          <input type="text" placeholder="Name" />
          <input type="email" placeholder="Email" />
          <textarea placeholder="Message"></textarea>
          <button className="btn-primary" type="submit">Send Message</button>
        </form>
      </section>
    </div>
  );
}

export default Contact;