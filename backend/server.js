const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Логирование запросов
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
  });
});

// API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/vacancies', require('./routes/vacancies'));
app.use('/api/applications', require('./routes/applications'));
app.use('/api/users', require('./routes/users'));

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: {
      code: 'ROUTE_NOT_FOUND',
      message: 'Маршрут не найден',
      details: `Путь ${req.originalUrl} не существует.`
    }
  });
});

// Error handler
app.use(require('./middleware/errorHandler'));

// Функция для создания тестовых данных
const createTestData = async () => {
  try {
    const Vacancy = require('./models/Vacancy');
    const Employer = require('./models/Employer');
    const User = require('./models/User');
    const Student = require('./models/Student');
    
    // Проверяем, есть ли уже данные
    const vacancyCount = await Vacancy.countDocuments();
    
    if (vacancyCount === 0) {
      console.log('📝 Создание тестовых данных...');
      
      // Создаем тестового работодателя
      const employerUser = new User({
        email: 'university@mail.ru',
        password: 'password123',
        role: 'employer'
      });
      await employerUser.save();

      const employer = new Employer({
        user: employerUser._id,
        companyName: 'Университетский Центр Карьеры',
        contactPerson: 'Мария Иванова',
        phone: '+7 (495) 123-45-67',
        description: 'Официальный карьерный центр университета'
      });
      await employer.save();

      // Создаем тестового студента
      const studentUser = new User({
        email: 'student@mail.ru',
        password: 'password123',
        role: 'student'
      });
      await studentUser.save();

      const student = new Student({
        user: studentUser._id,
        firstName: 'Анна',
        lastName: 'Петрова',
        faculty: 'Факультет компьютерных наук',
        year: 3,
        phone: '+7 (999) 123-45-67'
      });
      await student.save();

      // Тестовые вакансии
      const testVacancies = [
        {
          title: 'Ассистент преподавателя по программированию',
          description: 'Помощь в проведении практических занятий по программированию для студентов младших курсов. Проверка лабораторных работ, консультации студентов.',
          employer: employer._id,
          department: 'Факультет компьютерных наук',
          category: 'teaching',
          requirements: [
            'Знание Python/Java',
            'Успеваемость выше среднего',
            'Опыт преподавания приветствуется'
          ],
          skills: ['Python', 'Java', 'Обучение'],
          salary: { min: 25000, max: 35000, currency: 'RUB' },
          workType: 'part-time',
          location: 'Главный корпус',
          deadline: new Date('2024-12-31'),
          isActive: true
        },
        {
          title: 'Исследователь в проект по машинному обучению',
          description: 'Участие в исследовательском проекте по разработке систем машинного обучения для анализа образовательных данных.',
          employer: employer._id,
          department: 'Кафедра искусственного интеллекта',
          category: 'research',
          requirements: [
            'Знание Python',
            'Базовые знания ML',
            'Английский язык для чтения литературы'
          ],
          skills: ['Python', 'Machine Learning', 'Research'],
          salary: { min: 30000, max: 45000, currency: 'RUB' },
          workType: 'internship',
          location: 'Лаборатория AI',
          deadline: new Date('2024-11-30'),
          isActive: true
        },
        {
          title: 'Административный помощник деканата',
          description: 'Помощь в организации административных процессов деканата: работа с документами, прием студентов, организация мероприятий.',
          employer: employer._id,
          department: 'Деканат ФКН',
          category: 'administrative',
          requirements: [
            'Ответственность',
            'Грамотность',
            'Опыт работы с офисными программами'
          ],
          skills: ['Организация', 'Работа с документами', 'Коммуникация'],
          salary: { min: 20000, max: 28000, currency: 'RUB' },
          workType: 'part-time',
          location: 'Деканат',
          deadline: new Date('2024-10-31'),
          isActive: true
        },
        {
          title: 'Веб-разработчик для университетского портала',
          description: 'Разработка и поддержка веб-приложений для университетского портала. Работа с React, Node.js, MongoDB.',
          employer: employer._id,
          department: 'IT-отдел',
          category: 'technical',
          requirements: [
            'Знание JavaScript/TypeScript',
            'Опыт с React или аналогичными фреймворками',
            'Базовые знания баз данных'
          ],
          skills: ['JavaScript', 'React', 'Node.js', 'MongoDB'],
          salary: { min: 40000, max: 60000, currency: 'RUB' },
          workType: 'remote',
          location: 'Удаленно',
          deadline: new Date('2024-12-15'),
          isActive: true
        },
        {
          title: 'Лаборант химической лаборатории',
          description: 'Помощь в проведении химических экспериментов, подготовка реактивов, обслуживание лабораторного оборудования.',
          employer: employer._id,
          department: 'Химический факультет',
          category: 'scientific',
          requirements: [
            'Знание основ химии',
            'Аккуратность',
            'Ответственное отношение к технике безопасности'
          ],
          skills: ['Химия', 'Лабораторное оборудование'],
          salary: { min: 22000, max: 30000, currency: 'RUB' },
          workType: 'part-time',
          location: 'Химический корпус',
          deadline: new Date('2024-11-20'),
          isActive: true
        }
      ];

      await Vacancy.insertMany(testVacancies);
      console.log('✅ Тестовые данные созданы: 5 вакансий, 1 студент, 1 работодатель');
    }
  } catch (error) {
    console.error('❌ Ошибка создания тестовых данных:', error);
  }
};

// Подключение к MongoDB
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/university-job-portal';
    console.log('🔗 Подключение к MongoDB...');
    
    await mongoose.connect(mongoURI);
    console.log('✅ Подключение к MongoDB установлено');
    
    // Создаем тестовые данные
    await createTestData();
  } catch (error) {
    console.error('❌ Ошибка подключения к MongoDB:', error);
    process.exit(1);
  }
};

// Запуск сервера
const startServer = async () => {
  await connectDB();
  
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Сервер запущен на порту ${PORT}`);
    console.log(`🌐 Окружение: ${process.env.NODE_ENV || 'development'}`);
    console.log(`📊 Health check: http://localhost:${PORT}/health`);
    console.log(`🎯 Готов к работе!`);
  });
};

startServer();