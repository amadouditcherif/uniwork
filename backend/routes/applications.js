const express = require('express');
const Application = require('../models/Application');
const Student = require('../models/Student');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Получение заявок студента
router.get('/my-applications', auth, authorize('student'), async (req, res) => {
  try {
    const student = await Student.findOne({ user: req.user._id });
    
    if (!student) {
      return res.status(404).json({
        error: {
          code: 'STUDENT_NOT_FOUND',
          message: 'Профиль студента не найден',
          details: 'Пожалуйста, заполните профиль студента.'
        }
      });
    }

    const applications = await Application.find({ student: student._id })
      .populate({
        path: 'vacancy',
        populate: {
          path: 'employer',
          select: 'companyName contactPerson'
        }
      })
      .sort({ appliedAt: -1 });

    res.json({
      success: true,
      data: applications
    });

  } catch (error) {
    res.status(500).json({
      error: {
        code: 'APPLICATIONS_FETCH_FAILED',
        message: 'Ошибка получения заявок',
        details: error.message
      }
    });
  }
});

module.exports = router;