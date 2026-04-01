const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  firstName: {
    type: String,
    required: [true, 'Имя обязательно'],
    trim: true
  },
  lastName: {
    type: String,
    required: [true, 'Фамилия обязательна'],
    trim: true
  },
  faculty: {
    type: String,
    required: [true, 'Факультет обязателен']
  },
  year: {
    type: Number,
    min: 1,
    max: 6,
    required: [true, 'Курс обучения обязателен']
  },
  phone: {
    type: String,
    required: [true, 'Телефон обязателен']
  },
  skills: [String],
  resume: String,
  gpa: Number
}, {
  timestamps: true
});

module.exports = mongoose.model('Student', studentSchema);