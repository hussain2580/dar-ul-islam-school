import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="page-section">
      <div className="hero-card">
        <div>
          <p className="eyebrow">Welcome to Dar Ul Islam School</p>
          <h2>Empowering students with knowledge, faith, and discipline</h2>
          <p className="section-text">
            Dar Ul Islam School Saifpur offers a complete academic experience with strong values, smart fee management,
            teacher-led attendance systems, and student portals designed for parents.
          </p>
          <div className="hero-actions">
            <Link className="btn-primary" to="/about">Discover More</Link>
            <Link className="btn-secondary" to="/contact">Contact Us</Link>
          </div>
        </div>
        <div className="card">
          <h3>Our Approach</h3>
          <p>
            A modern school system with Principal control, teacher task assignment, fee tracking, attendance alerts,
            and student progress monitoring.
          </p>
        </div>
      </div>

      <div className="page-grid">
        <div className="card">
          <h3>Vision & Mission</h3>
          <p>
            To nurture every child through quality education, Islamic values, and a supportive academic environment.
          </p>
        </div>
        <div className="card">
          <h3>Achievements</h3>
          <p>
            Consistent academic progress, strong attendance, and effective communication between school and parents.
          </p>
        </div>
        <div className="card">
          <h3>Smart School Tools</h3>
          <p>
            Fee vouchers, payment tracking, attendance notifications, and homework portals all in one place.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;