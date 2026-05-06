function About() {
  return (
    <div className="page-section">
      <div className="page-grid">
        <div className="card">
          <h2>About Dar Ul Islam School</h2>
          <p className="section-text">
            Established to deliver balanced education, Dar Ul Islam School blends academic strength with Islamic
            values to prepare students for success and character development.
          </p>
        </div>
        <div className="card">
          <h3>History</h3>
          <p>
            Our school began as a local community effort and has grown into a trusted institution with a strong focus on
            discipline, unity, and academic progress.
          </p>
        </div>
      </div>

      <section className="page-grid">
        <div className="card">
          <h3>Principal</h3>
          <p>Leadership that ensures every system from staff administration to fee approval runs smoothly.</p>
        </div>
        <div className="card">
          <h3>Teachers</h3>
          <p>Dedicated faculty who manage attendance, assign homework, and support each student’s progress closely.</p>
        </div>
        <div className="card">
          <h3>Students</h3>
          <p>Students receive a safe, structured learning environment with tools for fee history, homework, and attendance.</p>
        </div>
      </section>
    </div>
  );
}

export default About;