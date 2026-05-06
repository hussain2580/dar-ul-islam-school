import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      const role = res.data.user.role;
      
      // Redirect based on role
      if (role === 'principal') navigate('/principal');
      else if (role === 'teacher') navigate('/teacher');
      else if (role === 'student') navigate('/student');
      else navigate('/');
    } catch (err) {
      setError(err.response?.data?.msg || 'Login failed. Check your credentials.');
      setLoading(false);
    }
  };

  const demoLogin = async (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', { 
        email: demoEmail, 
        password: demoPassword 
      });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      const role = res.data.user.role;
      
      if (role === 'principal') navigate('/principal');
      else if (role === 'teacher') navigate('/teacher');
      else if (role === 'student') navigate('/student');
    } catch (err) {
      setError('Demo login failed. Please try manual login.');
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-wrapper">
        <div className="login-card">
          <div className="login-header">
            <h2>School Portal Login</h2>
            <p className="subtitle">Digital Principal - Online Desk</p>
          </div>

          {error && <div className="error-message">{error}</div>}

          <form className="login-form" onSubmit={handleLogin}>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="Email" 
              required 
            />
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="Password" 
              required 
            />
            <button 
              className="btn-primary" 
              type="submit"
              disabled={loading}
            >
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <div className="demo-section">
            <p className="demo-title">Demo Accounts (Quick Login)</p>
            <div className="demo-buttons">
              <button 
                className="demo-btn principal-demo"
                onClick={() => demoLogin('principal@dis.com', 'Principal123')}
                disabled={loading}
              >
                👨‍💼 Principal
              </button>
              <button 
                className="demo-btn teacher-demo"
                onClick={() => demoLogin('aslam.teacher@dis.com', 'Teacher123')}
                disabled={loading}
              >
                👨‍🏫 Teacher
              </button>
              <button 
                className="demo-btn student-demo"
                onClick={() => demoLogin('ali.khan@class1.com', 'Student123')}
                disabled={loading}
              >
                👨‍🎓 Student
              </button>
            </div>
          </div>
        </div>

        <div className="login-info">
          <h3>Welcome to Dar Ul Islam School</h3>
          <p className="info-subtitle">Saifpur Campus</p>
          
          <div className="info-section">
            <h4>📋 Principal Dashboard</h4>
            <p>Manage students, teachers, fees, and school operations remotely.</p>
          </div>

          <div className="info-section">
            <h4>👨‍🏫 Teacher Portal</h4>
            <p>Mark attendance, assign homework, track student progress, and manage classes.</p>
          </div>

          <div className="info-section">
            <h4>📚 Student Hub</h4>
            <p>View fees, homework, attendance, and submit payment proofs online.</p>
          </div>

          <div className="info-section">
            <h4>💡 Features</h4>
            <ul>
              <li>✓ Real-time attendance tracking</li>
              <li>✓ Online homework management</li>
              <li>✓ Digital fee vouchers</li>
              <li>✓ Student progress tracking</li>
              <li>✓ Parent notifications</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;