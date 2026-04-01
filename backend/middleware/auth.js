const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    
    if (!token) {
      return res.status(401).json({
        error: {
          code: 'UNAUTHENTICATED',
          message: 'Токен аутентификации отсутствует',
          details: 'Доступ запрещен. Пожалуйста, войдите в систему.'
        }
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');
    
    if (!user) {
      return res.status(401).json({
        error: {
          code: 'UNAUTHENTICATED',
          message: 'Пользователь не найден',
          details: 'Неверный токен.'
        }
      });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({
      error: {
        code: 'UNAUTHENTICATED',
        message: 'Неверный токен',
        details: 'Пожалуйста, войдите снова.'
      }
    });
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        error: {
          code: 'ACCESS_DENIED',
          message: 'Доступ запрещен',
          details: `Роль ${req.user.role} не имеет доступа к этому ресурсу.`
        }
      });
    }
    next();
  };
};

module.exports = { auth, authorize };