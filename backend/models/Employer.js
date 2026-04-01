const mongoose = require('mongoose');

const employerSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  companyName: {
    type: String,
    required: [true, 'Название компании обязательно'],
    trim: true
  },
  contactPerson: {
    type: String,
    required: [true, 'Контактное лицо обязательно'],
    trim: true
  },
  phone: {
    type: String,
    required: [true, 'Телефон обязателен']
  },
  address: String,
  description: String,
  website: String
}, {
  timestamps: true
});

module.exports = mongoose.model('Employer', employerSchema);