const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Student = require('../models/Student');
const Employer = require('../models/Employer');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Регистрация
router.post('/register', async (req, res) => {
  try {
    const { email, password, role, firstName, lastName, faculty, year, phone, companyName, contactPerson } = req.body;

    // Проверка обязательных полей
    if (!email || !password || !role) {
      return res.status(400).json({
        error: {
          code: 'MISSING_FIELDS',
          message: 'Заполните все обязательные поля',
          details: 'Email, пароль и роль обязательны для заполнения.'
        }
      });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({
        error: {
          code: 'DUPLICATE_EMAIL',
          message: 'Этот email уже используется',
          details: 'Пожалуйста, используйте другой email.'
        }
      });
    }

    const user = new User({ email, password, role });
    await user.save();

    if (role === 'student') {
      if (!firstName || !lastName || !faculty || !year || !phone) {
        return res.status(400).json({
          error: {
            code: 'MISSING_STUDENT_FIELDS',
            message: 'Заполните все поля студента',
            details: 'Имя, фамилия, факультет, курс и телефон обязательны.'
          }
        });
      }

      const student = new Student({
        user: user._id,
        firstName,
        lastName,
        faculty,
        year: parseInt(year),
        phone
      });
      await student.save();
    } else if (role === 'employer') {
      if (!companyName || !contactPerson || !phone) {
        return res.status(400).json({
          error: {
            code: 'MISSING_EMPLOYER_FIELDS',
            message: 'Заполните все поля работодателя',
            details: 'Название компании, контактное лицо и телефон обязательны.'
          }
        });
      }

      const employer = new Employer({
        user: user._id,
        companyName,
        contactPerson,
        phone
      });
      await employer.save();
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role
      },
      message: 'Регистрация прошла успешно!'
    });

  } catch (error) {
    res.status(400).json({
      error: {
        code: 'REGISTRATION_FAILED',
        message: 'Ошибка регистрации',
        details: error.message
      }
    });
  }
});

// Вход в систему
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: {
          code: 'MISSING_CREDENTIALS',
          message: 'Заполните email и пароль',
          details: 'Оба поля обязательны для входа.'
        }
      });
    }

    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.correctPassword(password))) {
      return res.status(401).json({
        error: {
          code: 'INVALID_CREDENTIALS',
          message: 'Неверный email или пароль',
          details: 'Пожалуйста, проверьте ваши учетные данные.'
        }
      });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '30d' }
    );

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        email: user.email,
        role: user.role
      },
      message: 'Вход выполнен успешно!'
    });

  } catch (error) {
    res.status(500).json({
      error: {
        code: 'LOGIN_FAILED',
        message: 'Ошибка входа',
        details: error.message
      }
    });
  }
});

// Профиль пользователя
router.get('/me', auth, async (req, res) => {
  try {
    let profile;
    if (req.user.role === 'student') {
      profile = await Student.findOne({ user: req.user._id });
    } else if (req.user.role === 'employer') {
      profile = await Employer.findOne({ user: req.user._id });
    }

    res.json({
      success: true,
      user: {
        id: req.user._id,
        email: req.user.email,
        role: req.user.role,
        profile
      }
    });
  } catch (error) {
    res.status(500).json({
      error: {
        code: 'PROFILE_FETCH_FAILED',
        message: 'Ошибка получения профиля',
        details: error.message
      }
    });
  }
});

module.exports = router;