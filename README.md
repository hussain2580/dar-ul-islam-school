# 🎓 Dar Ul Islam School Management System

A comprehensive full-stack web application for managing school operations with interactive dashboards for Principal, Teachers, and Students/Parents.

## ✨ Features

### Principal Dashboard
- 📊 **Real-time Statistics**: View total students, teachers, active classes, and fee collection
- 👥 **User Management**: Create and manage student and teacher accounts
- 📚 **Class Overview**: View class details, attendance rates, and active assignments
- 📋 **Announcements & Tasks**: Post announcements and manage to-do lists
- 💰 **Fee Management**: Generate fee vouchers and approve payments
- 📱 **Remote Control**: Manage school operations from anywhere

### Teacher Portal
- ✏️ **Attendance Marking**: Quick attendance marking with real-time updates
- 📝 **Homework Management**: Assign homework with due dates and descriptions
- 👥 **Class Overview**: View students, topics, and assignment status
- 📊 **Student Engagement**: Track student engagement levels
- 🎯 **Progress Tracking**: Monitor student learning progress
- 📅 **Lesson Planning**: Manage lesson plans and resources

### Student/Parent Hub
- 📚 **My Classes**: View enrolled classes and live class schedules
- 📝 **Homework & Tasks**: See assignments with due dates and submissions
- 💳 **Fee Management**: View fee vouchers and payment history
- 📤 **Payment Upload**: Submit payment proof for fee approval
- 📊 **Learning Progress**: Track grades and completion rates
- 🎖️ **Badges & Achievements**: View earned badges and achievements
- 📅 **Attendance**: Check attendance percentage and records

## 🛠️ Tech Stack

- **Frontend**: React 19 + Vite
- **Backend**: Node.js + Express
- **Database**: MongoDB
- **Authentication**: JWT (JSON Web Tokens)
- **Security**: bcryptjs for password hashing
- **API Communication**: Axios

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud Atlas)
- npm or yarn

### Installation

1. **Clone and Install Dependencies**
   ```bash
   cd "c:\Users\HS TRADER\Dar Ul IslamSchool"
   
   # Install backend dependencies
   cd backend
   npm install
   
   # Install frontend dependencies
   cd ../frontend
   npm install
   ```

2. **Configure Environment Variables**
   
   Create or update `backend/.env`:
   ```env
   MONGO_URI=mongodb://localhost:27017/schoolDB
   JWT_SECRET=your_jwt_secret_key
   PORT=5000
   ADMIN_EMAIL=principal@dis.com
   ADMIN_PASSWORD=Principal123
   ```

3. **Start MongoDB**
   ```bash
   # If using local MongoDB
   mongod
   ```

4. **Start Development Servers**
   
   Terminal 1 - Backend:
   ```bash
   cd backend
   npm run dev
   # Server runs on http://localhost:5000
   ```
   
   Terminal 2 - Frontend:
   ```bash
   cd frontend
   npm run dev
   # App runs on http://localhost:5173
   ```

## 📝 Demo Accounts

### Principal
- **Email**: `principal@dis.com`
- **Password**: `Principal123`
- **Access**: Full school management, user creation, fee approval

### Teacher
- **Email**: `aslam.teacher@dis.com`
- **Password**: `Teacher123`
- **Access**: Attendance, homework, student progress

### Student
- **Email**: `ali.khan@class1.com`
- **Password**: `Student123`
- **Access**: Classes, homework, fees, attendance

## 🎯 Key Routes

### Frontend Routes
- `/` - Home page
- `/about` - About Us
- `/contact` - Contact
- `/login` - Login page
- `/principal` - Principal Dashboard
- `/teacher` - Teacher Dashboard
- `/student` - Student Dashboard

### API Endpoints

#### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - Register new user (admin only)

#### Users
- `GET /api/users` - Get all users
- `GET /api/users/teachers` - Get all teachers
- `GET /api/users/class/:className` - Get students by class
- `DELETE /api/users/:id` - Delete user

#### Attendance
- `POST /api/attendance` - Mark attendance
- `GET /api/attendance/student/:id` - Get student attendance
- `GET /api/attendance/class/:className/date/:date` - Get class attendance by date

#### Homework
- `POST /api/homework` - Create homework
- `GET /api/homework/class/:class` - Get homework for class

#### Fees
- `POST /api/fees/generate` - Generate monthly vouchers
- `GET /api/fees/student/:id` - Get student fees
- `GET /api/fees/student/all` - Get all fees
- `PUT /api/fees/approve/:id` - Approve fee payment
- `POST /api/fees/upload/:id` - Upload payment proof

## 🎨 Dashboard Highlights

### Principal Control Panel
- Visual statistics cards with key metrics
- Class overview with attendance and subject info
- User registration form with role-based fields
- Teacher directory management
- Announcements and to-do list management

### Teacher Desk
- Class selector with quick navigation
- Real-time attendance marking interface
- Homework assignment form with due dates
- Student engagement tracker
- Recent activity feed
- Lesson planning calendar

### Student Learning Hub
- Statistics showing classes, submissions, progress
- My Classes section with live class indicators
- Learning progress tracker with progress bars
- Fee history table with payment status
- Homework list with submission indicators
- Badges earned and achievements
- Attendance percentage circle
- Fee payment proof upload section

## 🔧 Configuration

### MongoDB Connection
The app attempts to connect to MongoDB on startup. If connection fails, it runs in offline mode with sample data.

### Sample Data
The backend automatically creates:
- Principal account on first run
- 6 sample student and teacher accounts for testing

## 📱 Responsive Design

All dashboards are fully responsive and work on:
- Desktop browsers (1024px and above)
- Tablets (768px - 1023px)
- Mobile devices (below 768px)

## 🔐 Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT-based authentication
- ✅ CORS enabled for safe cross-origin requests
- ✅ Input validation on forms
- ✅ User role-based access control

## 📦 Project Structure

```
Dar Ul IslamSchool/
├── backend/
│   ├── models/         # MongoDB schemas
│   ├── routes/         # API endpoints
│   ├── server.js       # Express server
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/      # React components
│   │   ├── App.jsx     # Main app component
│   │   ├── App.css     # Styling
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
└── README.md
```

## 🚀 Deployment

### Heroku/Vercel Deployment
1. Push to GitHub repository
2. Connect your repository to Heroku/Vercel
3. Set environment variables in deployment platform
4. Enable auto-deploy on push

### Docker Deployment
Create `Dockerfile` for both frontend and backend for containerized deployment.

## 🐛 Troubleshooting

### MongoDB Connection Failed
- Ensure MongoDB is running: `mongod` or use MongoDB Atlas cloud
- Check MONGO_URI in `.env` file
- App will run in offline mode if connection fails

### Port Already in Use
- Backend (5000): Kill process or change PORT in .env
- Frontend (5173): Vite will use next available port

### CORS Errors
- Ensure backend CORS is configured for frontend URL
- Check frontend API endpoint matches backend URL

## 📚 Further Development

### Planned Features
- [ ] SMS/WhatsApp notifications via Twilio
- [ ] Video conferencing integration
- [ ] Advanced grade book features
- [ ] Parent-teacher communication
- [ ] Mobile app (React Native)
- [ ] Advanced reporting and analytics
- [ ] Multi-language support

## 📄 License

This project is proprietary to Dar Ul Islam School.

## 📞 Support

For issues or questions, please contact the development team.

---

**Last Updated**: May 5, 2026
**Version**: 1.0.0