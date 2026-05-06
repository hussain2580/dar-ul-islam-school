import { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000/api';

function StudentDashboard() {
  const [student, setStudent] = useState({ class: '5', _id: '', name: 'Ali Raza' });
  const [fees, setFees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [homework, setHomework] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [progress, setProgress] = useState({
    overall: 78,
    completion: 89,
    badges: [
      { name: 'Math Whiz', icon: '🧮' },
      { name: 'Science Hero', icon: '🔬' },
      { name: 'Top Attendance', icon: '🏆' }
    ]
  });
  const [classes, setClasses] = useState([
    { grade: '5', subject: 'Math', status: 'Live Class starts in 5 mins', assignments: 2, next: 'Submit Worksheet 4' },
    { grade: '6', subject: 'Science', status: 'Live Class starts in 5 mins', assignments: 1, next: 'Submit Worksheet 5' },
    { grade: '7', subject: 'English', status: 'Lesson: Fractions', assignments: 1, next: 'Submit Worksheet 7' }
  ]);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      const user = JSON.parse(storedUser);
      setStudent(user);
      if (user._id) {
        fetchHomework(user.class);
        fetchAttendance(user._id, selectedDate);
        fetchFees(user._id);
      }
    } else {
      // Demo data
      fetchHomeworkByClass('5');
    }
  }, [selectedDate]);

  const fetchFees = async (studentId) => {
    try {
      const res = await axios.get(`${API}/fees/student/${studentId}`);
      setFees(res.data);
    } catch (err) {
      console.error('Error fetching fees:', err);
    }
  };

  const fetchAttendance = async (studentId, date) => {
    try {
      if (!studentId) return;
      const res = await axios.get(`${API}/attendance/student/${studentId}?date=${date}`);
      setAttendance(res.data);
    } catch (err) {
      console.error('Error fetching attendance:', err);
    }
  };

  const fetchHomework = async (className) => {
    try {
      if (!className) return;
      const res = await axios.get(`${API}/homework/class/${className}`);
      setHomework(res.data);
    } catch (err) {
      console.error('Error fetching homework:', err);
    }
  };

  const fetchHomeworkByClass = async (className) => {
    try {
      const res = await axios.get(`${API}/homework/class/${className}`);
      setHomework(res.data);
    } catch (err) {
      console.error('Error fetching homework:', err);
    }
  };

  const uploadPayment = async (file, feeId) => {
    if (!file) return;
    try {
      const formData = new FormData();
      formData.append('image', file);
      await axios.post(`${API}/fees/upload/${feeId}`, formData);
      alert('Payment proof uploaded successfully!');
      fetchFees(student._id);
    } catch (err) {
      alert('Error uploading payment: ' + err.message);
    }
  };

  const attendancePercentage = attendance.length
    ? Math.round((attendance.filter((a) => a.status === 'present').length / attendance.length) * 100)
    : 0;

  return (
    <div className="student-dashboard">
      <div className="dashboard-header">
        <h1>STUDENT HUB</h1>
        <p className="subtitle">استوڈنٹ سب - Online Student Desk</p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <p className="stat-label">سرگرم کلاسز</p>
            <p className="stat-value">3</p>
            <small>Today</small>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-content">
            <p className="stat-label">اگلے آئندہ تاریخیں</p>
            <p className="stat-value">4</p>
            <small>Submissions</small>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">✅</div>
          <div className="stat-content">
            <p className="stat-label">مکمل شدہ کورسز</p>
            <p className="stat-value">24</p>
            <small>Completed</small>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📊</div>
          <div className="stat-content">
            <p className="stat-label">مجموعی پیشرفت</p>
            <p className="stat-value">{progress.overall}%</p>
            <small>Overall</small>
          </div>
        </div>
      </div>

      <div className="page-grid">
        {/* Class Overview */}
        <div className="card">
          <h3>📚 My Classes</h3>
          <div className="classes-list">
            {classes.map((cls, idx) => (
              <div key={idx} className="class-item">
                <div className="class-badge">{cls.grade}th</div>
                <div className="class-details">
                  <h4>{cls.subject}</h4>
                  <p>{cls.status}</p>
                  <p className="next-task">{cls.next}</p>
                </div>
                <button className="btn-small">Join</button>
              </div>
            ))}
          </div>
        </div>

        {/* Learning Progress */}
        <div className="card learning-progress">
          <h3>📈 Learning Progress Journey</h3>
          <div className="progress-chart">
            <div className="progress-item">
              <div className="progress-label">Overall Average Grade</div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress.overall}%` }}></div>
              </div>
              <div className="progress-percent">{progress.overall}%</div>
            </div>
            <div className="progress-item">
              <div className="progress-label">Completion Rate</div>
              <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${progress.completion}%` }}></div>
              </div>
              <div className="progress-percent">{progress.completion}%</div>
            </div>
          </div>
        </div>
      </div>

      <div className="page-grid">
        {/* Fee History */}
        <div className="card">
          <h3>💳 Fee History</h3>
          {fees.length === 0 ? (
            <p>No fee records found.</p>
          ) : (
            <table className="fees-table">
              <tbody>
                {fees.slice(0, 6).map((fee) => (
                  <tr key={fee._id}>
                    <td>{fee.month}</td>
                    <td>Rs. {fee.amount}</td>
                    <td>
                      <span className={`status ${fee.status.toLowerCase()}`}>{fee.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Homework & Tasks */}
        <div className="card">
          <h3>📝 Homework & Tasks</h3>
          {homework.length === 0 ? (
            <p>No pending homework.</p>
          ) : (
            <ul className="homework-list">
              {homework.slice(0, 6).map((hw) => (
                <li key={hw._id} className="homework-item">
                  <div>
                    <strong>{hw.subject || 'Task'}</strong>
                    <p>{hw.description}</p>
                    <small>Due: {new Date(hw.dueDate).toLocaleDateString()}</small>
                  </div>
                  <span className="due-badge">
                    {new Date(hw.dueDate) > new Date() ? '⏳' : '✓'}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="page-grid">
        {/* Badges Earned */}
        <div className="card badges">
          <h3>🎖️ Badges Earned</h3>
          <div className="badges-grid">
            {progress.badges.map((badge, idx) => (
              <div key={idx} className="badge-item">
                <div className="badge-icon">{badge.icon}</div>
                <p>{badge.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Attendance */}
        <div className="card">
          <h3>📅 Attendance Percentage</h3>
          <div className="attendance-large">
            <div className="attendance-circle">
              <p className="attendance-percent">{attendancePercentage}%</p>
              <p className="attendance-label">Present this month</p>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Upload Section */}
      <div className="card payment-upload">
        <h3>📤 Upload Fee Payment Proof</h3>
        <p>Upload JPEG/PNG payment receipts for the principal to approve and mark your fee as paid.</p>
        {fees.length > 0 && (
          <div>
            <select id="feeSelect">
              {fees.map((fee) => (
                <option key={fee._id} value={fee._id}>
                  {fee.month} - Rs. {fee.amount} ({fee.status})
                </option>
              ))}
            </select>
            <input
              type="file"
              accept="image/png, image/jpeg"
              onChange={(e) => {
                const feeId = document.getElementById('feeSelect').value;
                uploadPayment(e.target.files[0], feeId);
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentDashboard;