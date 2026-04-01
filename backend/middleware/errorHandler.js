const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;

  console.error(err);

  if (err.name === 'CastError') {
    const message = 'Ресурс не найден';
    error = {
      code: 'RESOURCE_NOT_FOUND',
      message: message,
      details: `ID ${err.value} невалиден.`
    };
    return res.status(404).json({ error });
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    const value = err.keyValue[field];
    const message = `${field} '${value}' уже существует`;
    error = {
      code: 'DUPLICATE_ENTRY',
      message: message,
      details: 'Пожалуйста, используйте другое значение.'
    };
    return res.status(400).json({ error });
  }

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(val => ({
      field: val.path,
      message: val.message
    }));

    error = {
      code: 'VALIDATION_ERROR',
      message: 'Невалидные данные',
      details: 'Пожалуйста, исправьте ошибки в форме.',
      validationErrors: errors
    };
    return res.status(400).json({ error });
  }

  res.status(error.statusCode || 500).json({
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Внутренняя ошибка сервера',
      details: process.env.NODE_ENV === 'development' ? err.message : 'Пожалуйста, попробуйте позже.'
    }
  });
};

module.exports = errorHandler;