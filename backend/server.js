const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect to MongoDB with timeout
const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/schoolDB';
let dbConnected = false;

const connectDB = async () => {
  try {
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 10000
    });
    dbConnected = true;
    console.log('✓ MongoDB connected');
    
    const User = require('./models/User');
    const bcrypt = require('bcryptjs');

    const adminEmail = process.env.ADMIN_EMAIL || 'principal@dis.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'Principal123';

    const existing = await User.findOne({ email: adminEmail });
    if (!existing) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(adminPassword, salt);
      await User.create({
        name: 'School Principal',
        email: adminEmail,
        password: hashedPassword,
        role: 'principal',
        rawPassword: adminPassword
      });
      console.log(`✓ Default principal account created: ${adminEmail} / ${adminPassword}`);
    }
  } catch (err) {
    console.warn('⚠ MongoDB connection failed - running in offline mode');
    console.warn('  Error:', err.message);
    console.warn('  Make sure MongoDB is running or configure MONGO_URI in .env');
  }
};

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/users', require('./routes/users'));
app.use('/api/fees', require('./routes/fees'));
app.use('/api/attendance', require('./routes/attendance'));
app.use('/api/homework', require('./routes/homework'));
app.use('/api/lessons', require('./routes/lessons'));

const seedSampleAccounts = async () => {
  const User = require('./models/User');
  const bcrypt = require('bcryptjs');

  const sampleUsers = [
    { name: 'Ali Khan', email: 'ali.khan@class1.com', role: 'student', class: '1', password: 'Student123', phone: '03001234567' },
    { name: 'Aisha Bibi', email: 'aisha.bibi@class1.com', role: 'student', class: '1', password: 'Student123', phone: '03007654321' },
    { name: 'Amir Raza', email: 'amir.raza@class2.com', role: 'student', class: '2', password: 'Student123', phone: '03009876543' },
    { name: 'Sara Nasir', email: 'sara.nasir@class2.com', role: 'student', class: '2', password: 'Student123', phone: '03005432109' },
    { name: 'Mr. Aslam', email: 'aslam.teacher@dis.com', role: 'teacher', subject: 'Math', password: 'Teacher123' },
    { name: 'Ms. Fariha', email: 'fariha.teacher@dis.com', role: 'teacher', subject: 'English', password: 'Teacher123' }
  ];

  for (const sample of sampleUsers) {
    const existing = await User.findOne({ email: sample.email });
    if (!existing) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(sample.password, salt);
      await User.create({
        name: sample.name,
        email: sample.email,
        password: hashedPassword,
        role: sample.role,
        phone: sample.phone,
        class: sample.class,
        subject: sample.subject,
        rawPassword: sample.password
      });
      console.log(`✓ Created sample account: ${sample.email}`);
    }
  }
};

connectDB().then(() => seedSampleAccounts().catch((err) => console.warn('Sample seed error', err)));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));