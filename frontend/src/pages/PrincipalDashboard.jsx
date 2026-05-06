import { useState, useEffect } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000/api';

function PrincipalDashboard() {
  const [stats, setStats] = useState({ students: 0, teachers: 0, classes: 0, fees: 0 });
  const [allUsers, setAllUsers] = useState([]);
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [classFilter, setClassFilter] = useState('1');
  const [fees, setFees] = useState([]);
  const [announcements, setAnnouncements] = useState([
    { id: 1, title: 'Important: Online PTM scheduled on Saturday, 15th.', type: 'important' },
    { id: 2, title: 'Holiday: Iqbal Day, 9th Nov.', type: 'holiday' }
  ]);
  const [todos, setTodos] = useState([
    { id: 1, title: 'Review Grade 8 Syllabus', completed: true },
    { id: 2, title: 'Approve Leave Request: S. Ahmed', completed: false },
    { id: 3, title: 'Check Fee Defaulters List', completed: false }
  ]);
  const [newAnnouncement, setNewAnnouncement] = useState('');
  const [showUserForm, setShowUserForm] = useState(false);
  const [form, setForm] = useState({
    role: 'student',
    name: '',
    email: '',
    phone: '',
    class: '1',
    subject: '',
    parentName: '',
    dob: '',
    address: '',
    previousSchool: '',
    documents: '',
    qualification: '',
    experience: '',
    salary: ''
  });

  useEffect(() => {
    fetchUsers();
    fetchStudentsByClass(classFilter);
    fetchTeachers();
    fetchFees();
  }, [classFilter]);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(`${API}/users`);
      setAllUsers(res.data);
      const studentCount = res.data.filter((u) => u.role === 'student').length;
      const teacherCount = res.data.filter((u) => u.role === 'teacher').length;
      const classCount = new Set(res.data.filter((u) => u.role === 'student').map((u) => u.class)).size;
      setStats((prev) => ({ ...prev, students: studentCount, teachers: teacherCount, classes: classCount }));
    } catch (err) {
      console.error('Error fetching users:', err);
    }
  };

  const fetchStudentsByClass = async (className) => {
    try {
      const res = await axios.get(`${API}/users/class/${className}`);
      setStudents(res.data);
    } catch (err) {
      setStudents([]);
    }
  };

  const fetchTeachers = async () => {
    try {
      const res = await axios.get(`${API}/users/teachers`);
      setTeachers(res.data);
    } catch (err) {
      console.error('Error fetching teachers:', err);
    }
  };

  const fetchFees = async () => {
    try {
      const res = await axios.get(`${API}/fees/student/all`);
      setFees(res.data);
      const totalFees = res.data.reduce((sum, fee) => sum + fee.amount, 0);
      setStats((prev) => ({ ...prev, fees: totalFees }));
    } catch (err) {
      console.error('Error fetching fees:', err);
    }
  };

  const createUser = async (e) => {
    e.preventDefault();
    const password = `User${Math.floor(1000 + Math.random() * 9000)}`;
    const payload = {
      ...form,
      password,
      documents: form.documents ? form.documents.split(',').map((item) => item.trim()) : []
    };

    try {
      const res = await axios.post(`${API}/auth/register`, payload);
      if (res.data.user) {
        alert(`Created ${res.data.user.role} account\nEmail: ${res.data.user.email}\nPassword: ${password}`);
        setForm({
          role: 'student',
          name: '',
          email: '',
          phone: '',
          class: '1',
          subject: '',
          parentName: '',
          dob: '',
          address: '',
          previousSchool: '',
          documents: '',
          qualification: '',
          experience: '',
          salary: ''
        });
        setShowUserForm(false);
        fetchUsers();
        fetchStudentsByClass(classFilter);
        fetchTeachers();
      }
    } catch (err) {
      alert('Error creating user: ' + err.response?.data?.msg || err.message);
    }
  };

  const deleteUser = async (id) => {
    if (confirm('Are you sure?')) {
      try {
        await axios.delete(`${API}/users/${id}`);
        fetchUsers();
        fetchStudentsByClass(classFilter);
        fetchTeachers();
      } catch (err) {
        alert('Error deleting user: ' + err.message);
      }
    }
  };

  const addAnnouncement = () => {
    if (newAnnouncement.trim()) {
      setAnnouncements([...announcements, { id: Date.now(), title: newAnnouncement, type: 'info' }]);
      setNewAnnouncement('');
    }
  };

  const toggleTodo = (id) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const classList = Array.from(new Set(allUsers.filter((u) => u.role === 'student').map((u) => u.class))).sort();

  return (
    <div className="principal-dashboard">
      <div className="dashboard-header">
        <h1>Principal's Control Panel</h1>
        <p className="subtitle">Remote School Management</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <p className="stat-label">کل طالب علم</p>
            <p className="stat-value">{stats.students}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👨‍🏫</div>
          <div className="stat-content">
            <p className="stat-label">سرگرم اساتذہ</p>
            <p className="stat-value">{stats.teachers}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📚</div>
          <div className="stat-content">
            <p className="stat-label">لازوں کلاسز</p>
            <p className="stat-value">{stats.classes} Now</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-content">
            <p className="stat-label">فیس وصول</p>
            <p className="stat-value">Rs. {(stats.fees / 100000).toFixed(1)}M</p>
          </div>
        </div>
      </div>

      <div className="page-section">
        <div className="page-grid">
          <div className="card">
            <h2>Class Overview</h2>
            <p className="section-text">Manage the school remotely with student, teacher, and class-specific controls.</p>
          </div>
        </div>
      </div>

      {/* Class Overview Cards */}
      <div className="classes-grid">
        {classList.length === 0 ? (
          <p>No classes yet. Add students to create classes.</p>
        ) : (
          classList.slice(0, 3).map((cls) => {
            const classStudents = allUsers.filter((u) => u.role === 'student' && u.class === cls);
            const absentCount = 2; // Sample data
            return (
              <div key={cls} className="class-card">
                <div className="class-header">
                  <h3>{cls}th</h3>
                  <span className="class-label">Class</span>
                </div>
                <div className="class-info">
                  <p>Attendance: 92%</p>
                  <p>Ongoing: History (Live)</p>
                  {absentCount > 0 && <p className="alert">Alert: {absentCount} Absentees</p>}
                </div>
                <div className="class-actions">
                  <button className="btn-small">Join Class</button>
                  <button className="btn-small-alt">Contact Teacher</button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <div className="page-grid">
        <div className="card">
          <h3>Register New User</h3>
          <form className="contact-form" onSubmit={createUser}>
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
            </select>
            <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full Name" required />
            <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email" required />
            <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone" />

            {form.role === 'student' && (
              <>
                <input value={form.class} onChange={(e) => setForm({ ...form, class: e.target.value })} placeholder="Class" required />
                <input value={form.parentName} onChange={(e) => setForm({ ...form, parentName: e.target.value })} placeholder="Parent / Guardian" />
                <input type="date" value={form.dob} onChange={(e) => setForm({ ...form, dob: e.target.value })} />
                <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Address" />
                <input value={form.previousSchool} onChange={(e) => setForm({ ...form, previousSchool: e.target.value })} placeholder="Previous School" />
                <input value={form.documents} onChange={(e) => setForm({ ...form, documents: e.target.value })} placeholder="Documents (comma-separated)" />
              </>
            )}

            {form.role === 'teacher' && (
              <>
                <input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Subject" required />
                <input value={form.qualification} onChange={(e) => setForm({ ...form, qualification: e.target.value })} placeholder="Qualifications" />
                <input value={form.experience} onChange={(e) => setForm({ ...form, experience: e.target.value })} placeholder="Experience" />
                <input type="number" value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} placeholder="Salary" />
              </>
            )}

            <button className="btn-primary" type="submit">Create Account</button>
          </form>
        </div>

        <div className="card">
          <h3>Quick Actions</h3>
          <button className="btn-secondary" type="button" onClick={fetchUsers}>Refresh Users</button>
          <button className="btn-secondary" type="button" onClick={fetchTeachers}>Refresh Teachers</button>
          <button className="btn-secondary" type="button" onClick={() => fetchStudentsByClass(classFilter)}>
            Refresh Class {classFilter}
          </button>
          <div style={{ marginTop: '20px' }}>
            <strong>Remote Management</strong>
            <p>Manage attendance, classes, and teacher assignments from anywhere.</p>
          </div>
        </div>
      </div>

      <section className="page-grid">
        <div className="card">
          <h3>Students in Class {classFilter}</h3>
          <label htmlFor="classFilter">Select class</label>
          <select
            id="classFilter"
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            style={{ width: '100%', marginTop: '10px' }}
          >
            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'].map((cls) => (
              <option key={cls} value={cls}>{cls}</option>
            ))}
          </select>
          <ul>
            {students.length === 0 && <li>No students found for this class yet.</li>}
            {students.map((student) => (
              <li key={student._id}>
                <strong>{student.name}</strong> — Class {student.class}
                <div>{student.email}</div>
                <button className="btn-secondary" type="button" onClick={() => deleteUser(student._id)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>

        <div className="card">
          <h3>Teacher Directory</h3>
          <ul>
            {teachers.length === 0 && <li>No teachers added yet.</li>}
            {teachers.map((teacher) => (
              <li key={teacher._id}>
                <strong>{teacher.name}</strong> — {teacher.subject || 'Subject not set'}
                <div>{teacher.email}</div>
                <button className="btn-secondary" type="button" onClick={() => deleteUser(teacher._id)}>Delete</button>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Announcements & To-Do Section */}
      <div className="page-grid">
        <div className="card announcements">
          <h3>Announcements</h3>
          <div className="announcements-list">
            {announcements.map((ann) => (
              <div key={ann.id} className={`announcement-item ${ann.type}`}>
                <span className="announcement-type">{ann.type === 'important' ? '⚠️' : ann.type === 'holiday' ? '🎉' : 'ℹ️'}</span>
                <p>{ann.title}</p>
              </div>
            ))}
          </div>
          <div style={{ marginTop: '15px' }}>
            <input
              type="text"
              placeholder="Add new announcement..."
              value={newAnnouncement}
              onChange={(e) => setNewAnnouncement(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addAnnouncement()}
            />
            <button className="btn-primary" onClick={addAnnouncement} style={{ marginTop: '10px' }}>Add</button>
          </div>
        </div>

        <div className="card todos">
          <h3>To-Do</h3>
          <div className="todos-list">
            {todos.map((todo) => (
              <div key={todo.id} className="todo-item">
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                />
                <label className={todo.completed ? 'completed' : ''}>{todo.title}</label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PrincipalDashboard;
