const mongoose = require('mongoose');

const vacancySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Название вакансии обязательно'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Описание вакансии обязательно']
  },
  employer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Employer',
    required: true
  },
  department: {
    type: String,
    required: [true, 'Кафедра/факультет обязателен']
  },
  category: {
    type: String,
    enum: ['teaching', 'research', 'administrative', 'technical', 'scientific', 'cultural', 'sports', 'other'],
    required: true
  },
  requirements: [String],
  skills: [String],
  salary: {
    min: Number,
    max: Number,
    currency: { type: String, default: 'RUB' }
  },
  workType: {
    type: String,
    enum: ['full-time', 'part-time', 'internship', 'remote', 'seasonal'],
    required: true
  },
  location: String,
  deadline: Date,
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Vacancy', vacancySchema);