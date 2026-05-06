import { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000/api';

function TeacherDashboard() {
  const [className, setClassName] = useState('5');
  const [students, setStudents] = useState([]);
  const [homework, setHomework] = useState({ class: '5', subject: '', description: '', dueDate: '' });
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState({});
  const [recentActivity, setRecentActivity] = useState([
    { type: 'submitted', text: "Khalid's Math Quiz", time: '2 hours ago' },
    { type: 'graded', text: "Hina's Science Project", time: '4 hours ago' }
  ]);
  const [allHomework, setAllHomework] = useState([]);
  const [engagementData, setEngagementData] = useState([
    { name: 'Ali Khan', level: 'Highly Engaged', color: '#4caf50' },
    { name: 'Hina Ali', level: 'Low Engagement', color: '#ff6b6b' },
    { name: 'Ali Iktul', level: 'Low Engagement', color: '#ff6b6b' },
    { name: 'Hina Ali', level: 'Low Engagement', color: '#ff6b6b' }
  ]);

  useEffect(() => {
    fetchStudents();
    fetchHomework();
  }, [className]);

  const fetchStudents = async () => {
    try {
      const res = await axios.get(`${API}/users/class/${className}`);
      setStudents(res.data);
      // Initialize attendance object
      const initialAttendance = {};
      res.data.forEach((student) => {
        initialAttendance[student._id] = 'present';
      });
      setAttendance(initialAttendance);
    } catch (err) {
      console.error('Error fetching students:', err);
      setStudents([]);
    }
  };

  const fetchHomework = async () => {
    try {
      const res = await axios.get(`${API}/homework/class/${className}`);
      setAllHomework(res.data);
    } catch (err) {
      console.error('Error fetching homework:', err);
    }
  };

  const markAttendance = async (studentId, status) => {
    try {
      setAttendance((prev) => ({ ...prev, [studentId]: status }));
      await axios.post(`${API}/attendance`, {
        studentId,
        studentClass: className,
        date: attendanceDate,
        status,
        teacherId: 'currentTeacherId'
      });
    } catch (err) {
      console.error('Error marking attendance:', err);
    }
  };

  const assignHomework = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API}/homework`, {
        ...homework,
        class: className,
        assignedBy: 'teacherId'
      });
      setHomework({ class: className, subject: '', description: '', dueDate: '' });
      fetchHomework();
      alert('Homework assigned successfully!');
    } catch (err) {
      alert('Error assigning homework: ' + err.response?.data?.msg || err.message);
    }
  };

  return (
    <div className="teacher-dashboard">
      <div className="dashboard-header">
        <h1>فیر دیش بور</h1>
        <p className="subtitle">Remote Teacher Desk</p>
      </div>

      {/* Class Selection */}
      <div className="class-selector">
        <label htmlFor="classFilter">Select Class:</label>
        <select
          id="classFilter"
          value={className}
          onChange={(e) => setClassName(e.target.value)}
        >
          {['5', '6', '7', '8', '9', '10', '11', '12'].map((cls) => (
            <option key={cls} value={cls}>{cls}th Class</option>
          ))}
        </select>
      </div>

      {/* Class Overview Cards */}
      <div className="classes-grid">
        <div className="class-card">
          <div className="class-header">
            <h3>{className}th</h3>
            <span className="class-label">Class</span>
          </div>
          <div className="class-info">
            <p><strong>Current Topic:</strong> Fractions</p>
            <p><strong>Next Live Class:</strong> in 10 mins</p>
            <p className="assignments"><strong>Active Assignments:</strong> 2</p>
            <p className="attendance"><strong>Attendance:</strong> 92%</p>
          </div>
          <div className="class-actions">
            <button className="btn-small">Start Live Class</button>
          </div>
        </div>
      </div>

      <div className="page-grid">
        {/* Homework Assignment Form */}
        <div className="card">
          <h3>📝 Assign Homework</h3>
          <form className="contact-form" onSubmit={assignHomework}>
            <input
              type="text"
              placeholder="Subject (e.g., Mathematics)"
              value={homework.subject}
              onChange={(e) => setHomework({ ...homework, subject: e.target.value })}
              required
            />
            <textarea
              placeholder="Description & Instructions"
              value={homework.description}
              onChange={(e) => setHomework({ ...homework, description: e.target.value })}
              required
            />
            <input
              type="date"
              value={homework.dueDate}
              onChange={(e) => setHomework({ ...homework, dueDate: e.target.value })}
              required
            />
            <button className="btn-primary" type="submit">Post Assignment</button>
          </form>
        </div>

        {/* Recent Activity */}
        <div className="card recent-activity">
          <h3>📊 Recent Activity</h3>
          <div className="activity-list">
            {recentActivity.map((activity, idx) => (
              <div key={idx} className="activity-item">
                <span className="activity-type">{activity.type === 'submitted' ? '✅' : '⭐'}</span>
                <div>
                  <p><strong>{activity.type === 'submitted' ? 'Submitted' : 'Graded'}:</strong> {activity.text}</p>
                  <small>{activity.time}</small>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Attendance Section */}
      <div className="card">
        <h3>✏️ Mark Attendance</h3>
        <div className="attendance-controls">
          <label htmlFor="attendanceDate">Attendance Date:</label>
          <input
            type="date"
            id="attendanceDate"
            value={attendanceDate}
            onChange={(e) => setAttendanceDate(e.target.value)}
          />
        </div>
        <div className="attendance-grid">
          {students.map((student) => (
            <div key={student._id} className="attendance-item">
              <p>{student.name}</p>
              <div className="attendance-buttons">
                <button
                  className={`btn-small ${attendance[student._id] === 'present' ? 'active' : ''}`}
                  onClick={() => markAttendance(student._id, 'present')}
                >
                  ✓ Present
                </button>
                <button
                  className={`btn-small ${attendance[student._id] === 'absent' ? 'active' : ''}`}
                  onClick={() => markAttendance(student._id, 'absent')}
                >
                  ✕ Absent
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Student Engagement Tracker */}
      <div className="page-grid">
        <div className="card">
          <h3>👥 Student Engagement Tracker</h3>
          <div className="engagement-list">
            {engagementData.map((student, idx) => (
              <div key={idx} className="engagement-item">
                <div className="engagement-avatar" style={{ backgroundColor: student.color }}></div>
                <div className="engagement-info">
                  <p className="name">{student.name} (Grade {5 + idx}):</p>
                  <p className={`level ${student.level.toLowerCase().replace(' ', '-')}`}>{student.level}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>📅 Lesson Planning Calendar</h3>
          <div className="lesson-calendar">
            <div className="calendar-item checked">Lesson Plan Calendar</div>
            <div className="calendar-item">Teacher resources</div>
            <div className="calendar-item">Teacher resources</div>
          </div>
          <p style={{ marginTop: '15px', fontSize: '0.9em', color: '#666' }}>Manage your lesson plans and track student progress here.</p>
        </div>
      </div>
    </div>
  );
}

export default TeacherDashboard;