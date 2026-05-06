const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['principal', 'teacher', 'student'], required: true },
  phone: { type: String },
  class: { type: String }, // for students
  subject: { type: String }, // for teachers
  parentName: { type: String },
  dob: { type: Date },
  address: { type: String },
  previousSchool: { type: String },
  documents: [{ type: String }],
  qualification: { type: String },
  experience: { type: String },
  salary: { type: Number },
  rawPassword: { type: String }, // plain text for principal to share with students/teachers
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);