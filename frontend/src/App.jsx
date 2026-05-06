import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import logo from './assets/logo.svg';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Login from './pages/Login';
import PrincipalDashboard from './pages/PrincipalDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import StudentDashboard from './pages/StudentDashboard';
import './App.css';

function Layout({ children }) {
  return (
    <div className="app-shell">
      <header className="site-header">
        <div className="brand-group">
          <img src={logo} className="logo" alt="Dar Ul Islam School logo" />
          <div>
            <p className="eyebrow">Dar Ul Islam School</p>
            <h1>Saifpur Campus</h1>
          </div>
        </div>
        <nav className="site-nav">
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/about">About Us</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/login">Principal Login</NavLink>
        </nav>
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <p>Dar Ul Islam School • Faith • Unity • Discipline</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/principal" element={<PrincipalDashboard />} />
          <Route path="/teacher" element={<TeacherDashboard />} />
          <Route path="/student" element={<StudentDashboard />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
