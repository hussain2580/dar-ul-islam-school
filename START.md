# 🚀 Quick Start Guide - Dar Ul Islam School Management System

## Step-by-Step Setup

### 1️⃣ Prerequisites
- ✅ Node.js installed
- ✅ MongoDB running (locally or Atlas)
- ✅ VS Code or any code editor

### 2️⃣ Start Backend Server

```powershell
# Open PowerShell and navigate to backend
cd "c:\Users\HS TRADER\Dar Ul IslamSchool\backend"

# Start development server
npm run dev
```

**Expected Output:**
```
✓ MongoDB connected
✓ Default principal account created
Server running on port 5000
```

### 3️⃣ Start Frontend Server

```powershell
# Open new PowerShell window and navigate to frontend
cd "c:\Users\HS TRADER\Dar Ul IslamSchool\frontend"

# Start development server
npm run dev
```

**Expected Output:**
```
  VITE v8.0.10  ready in 245 ms
  ➜  Local:   http://localhost:5173/
```

### 4️⃣ Access the Application

Open your browser and go to: **http://localhost:5173/**

## 🔐 Login with Demo Accounts

### Option A: Quick Login Buttons
On the login page, click one of the demo buttons:
- 👨‍💼 **Principal**
- 👨‍🏫 **Teacher**  
- 👨‍🎓 **Student**

### Option B: Manual Login

| Role | Email | Password |
|------|-------|----------|
| 👨‍💼 Principal | `principal@dis.com` | `Principal123` |
| 👨‍🏫 Teacher | `aslam.teacher@dis.com` | `Teacher123` |
| 👨‍🎓 Student | `ali.khan@class1.com` | `Student123` |

## 🎯 Features to Try

### Principal Dashboard
1. ✅ View statistics and metrics
2. ✅ Register new users (students/teachers)
3. ✅ Manage students by class
4. ✅ View teacher directory
5. ✅ Manage announcements
6. ✅ Track to-do items

### Teacher Dashboard
1. ✅ Select class and view students
2. ✅ Mark attendance with one click
3. ✅ Assign homework with due dates
4. ✅ View student engagement levels
5. ✅ Track recent activity
6. ✅ Plan lessons

### Student Dashboard
1. ✅ View all enrolled classes
2. ✅ Check homework assignments
3. ✅ View fee vouchers and history
4. ✅ Upload payment proofs
5. ✅ Track learning progress
6. ✅ View earned badges
7. ✅ Check attendance percentage

## 🔌 API Testing

### Test Endpoints with cURL or Postman

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"principal@dis.com","password":"Principal123"}'
```

**Get All Users:**
```bash
curl http://localhost:5000/api/users
```

**Get Students by Class:**
```bash
curl http://localhost:5000/api/users/class/5
```

## 📊 Database

### MongoDB Connection
- **Local**: `mongodb://localhost:27017/schoolDB`
- **Atlas**: Update `MONGO_URI` in `backend/.env`

### Sample Collections
- Users (Principal, Teachers, Students)
- Fees (Fee records)
- Attendance (Attendance marks)
- Homework (Assignments)
- Lessons (Lesson plans)

## 🛠️ Development Tools

### Backend Commands
```bash
npm run dev    # Start development server with auto-reload
npm start      # Start production server
```

### Frontend Commands
```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run preview # Preview production build
npm run lint   # Run ESLint
```

## ✨ Customization

### Change School Name
Edit `frontend/src/App.jsx`:
```javascript
<p className="eyebrow">Your School Name</p>
<h1>Your Campus Name</h1>
```

### Change Colors
Edit `frontend/src/App.css`:
```css
.site-header {
  background: #003366;  /* Change this color */
}
```

### Change Default Credentials
Edit `backend/.env`:
```env
ADMIN_EMAIL=principal@dis.com
ADMIN_PASSWORD=Principal123
```

## 🐛 Common Issues & Solutions

### ❌ MongoDB Connection Error
**Problem:** "MongoDB connection failed"
- ✅ Ensure MongoDB is running
- ✅ Check MONGO_URI in `.env`
- ✅ App will work offline with sample data

### ❌ Port Already in Use
**Problem:** "Port 5000 is already in use"
- ✅ Change PORT in `.env` or
- ✅ Kill the process using that port

### ❌ Blank Page on Frontend
**Problem:** App loads but shows nothing
- ✅ Check browser console for errors (F12)
- ✅ Ensure backend is running on port 5000
- ✅ Clear browser cache (Ctrl+Shift+Delete)

### ❌ Network Errors
**Problem:** "Cannot POST /api/auth/login"
- ✅ Verify backend server is running
- ✅ Check API URL in frontend (http://localhost:5000/api)
- ✅ Ensure CORS is enabled in Express

## 📱 Test on Different Devices

### Desktop
- Open http://localhost:5173 in any browser

### Mobile
- Get your computer's IP: `ipconfig` (look for IPv4 Address)
- On mobile device open: `http://<your-ip>:5173`

### Tablet
- Same as mobile, just test responsive layout

## 🚀 Next Steps

1. **Create More Test Users**: Use Principal dashboard to create more accounts
2. **Test Data Entry**: Add classes, homework, and attendance records
3. **Try All Features**: Explore each dashboard thoroughly
4. **Check Responsiveness**: Test on different screen sizes
5. **Review Code**: Examine the React components and API routes

## 📞 Support & Help

- Check README.md for detailed documentation
- Review backend route files in `/routes`
- Check frontend components in `/src/pages`
- Look at MongoDB models in `/models`

## ✅ Verification Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] Can access http://localhost:5173 in browser
- [ ] Can log in with principal account
- [ ] Principal dashboard loads with statistics
- [ ] Can switch to Teacher dashboard
- [ ] Can switch to Student dashboard
- [ ] All API endpoints respond correctly

---

🎉 **You're all set! Happy coding!** 🎉

For questions or issues, check the README.md or examine the source code.
