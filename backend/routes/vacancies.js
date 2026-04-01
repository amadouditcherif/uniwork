const express = require('express');
const Vacancy = require('../models/Vacancy');
const Employer = require('../models/Employer');
const Application = require('../models/Application');
const Student = require('../models/Student');
const { auth, authorize } = require('../middleware/auth');

const router = express.Router();

// Получение всех вакансий с фильтрацией
router.get('/', async (req, res) => {
  try {
    const {
      category,
      workType,
      department,
      search,
      page = 1,
      limit = 12
    } = req.query;

    const filter = { isActive: true };
    
    if (category && category !== 'all') filter.category = category;
    if (workType && workType !== 'all') filter.workType = workType;
    if (department && department !== 'all') filter.department = { $regex: department, $options: 'i' };
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { department: { $regex: search, $options: 'i' } }
      ];
    }

    const vacancies = await Vacancy.find(filter)
      .populate('employer', 'companyName contactPerson')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Vacancy.countDocuments(filter);

    // Фильтры для фронтенда
    const filters = {
      categories: ['teaching', 'research', 'administrative', 'technical', 'scientific', 'cultural', 'sports', 'other'],
      departments: [
        'Факультет компьютерных наук',
        'Механико-математический факультет',
        'Физический факультет',
        'Химический факультет',
        'Биологический факультет',
        'Филологический факультет',
        'Исторический факультет',
        'Экономический факультет',
        'Юридический факультет',
        'Факультет психологии',
        'Факультет иностранных языков',
        'Медицинский факультет',
        'Инженерный факультет',
        'Факультет искусств',
        'Деканат',
        'Библиотека',
        'IT-отдел',
        'Администрация'
      ],
      workTypes: ['full-time', 'part-time', 'internship', 'remote', 'seasonal']
    };

    res.json({
      success: true,
      data: vacancies,
      filters: filters,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });

  } catch (error) {
    res.status(500).json({
      error: {
        code: 'VACANCIES_FETCH_FAILED',
        message: 'Ошибка получения вакансий',
        details: error.message
      }
    });
  }
});

// Получение конкретной вакансии
router.get('/:id', async (req, res) => {
  try {
    const vacancy = await Vacancy.findById(req.params.id)
      .populate('employer', 'companyName contactPerson phone description');

    if (!vacancy) {
      return res.status(404).json({
        error: {
          code: 'VACANCY_NOT_FOUND',
          message: 'Вакансия не найдена',
          details: `Вакансия с ID ${req.params.id} не существует.`
        }
      });
    }

    res.json({
      success: true,
      data: vacancy
    });

  } catch (error) {
    res.status(500).json({
      error: {
        code: 'VACANCY_FETCH_FAILED',
        message: 'Ошибка получения вакансии',
        details: error.message
      }
    });
  }
});

// Подача заявки на вакансию
router.post('/:id/apply', auth, authorize('student'), async (req, res) => {
  try {
    const { coverLetter } = req.body;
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

    const vacancy = await Vacancy.findById(req.params.id);
    if (!vacancy || !vacancy.isActive) {
      return res.status(404).json({
        error: {
          code: 'VACANCY_NOT_FOUND',
          message: 'Вакансия не найдена или неактивна',
          details: 'Невозможно подать заявку на эту вакансию.'
        }
      });
    }

    // Проверяем дедлайн
    if (vacancy.deadline && new Date() > vacancy.deadline) {
      return res.status(400).json({
        error: {
          code: 'VACANCY_EXPIRED',
          message: 'Срок подачи заявок истек',
          details: 'Невозможно подать заявку на вакансию с истекшим сроком.'
        }
      });
    }

    // Проверяем, не подавал ли студент уже заявку
    const existingApplication = await Application.findOne({
      student: student._id,
      vacancy: vacancy._id
    });

    if (existingApplication) {
      return res.status(409).json({
        error: {
          code: 'DUPLICATE_APPLICATION',
          message: 'Вы уже подавали заявку на эту вакансию',
          details: 'Нельзя подавать несколько заявок на одну вакансию.'
        }
      });
    }

    const application = new Application({
      student: student._id,
      vacancy: vacancy._id,
      coverLetter: coverLetter || `Заявка от студента ${student.firstName} ${student.lastName}`
    });

    await application.save();

    await application.populate('student', 'firstName lastName faculty year');
    await application.populate({
      path: 'vacancy',
      populate: {
        path: 'employer',
        select: 'companyName'
      }
    });

    res.status(201).json({
      success: true,
      data: application,
      message: 'Заявка успешно подана! Ожидайте ответа от работодателя.'
    });

  } catch (error) {
    res.status(400).json({
      error: {
        code: 'APPLICATION_SUBMISSION_FAILED',
        message: 'Ошибка подачи заявки',
        details: error.message
      }
    });
  }
});

module.exports = router;