const express = require('express');
const router = express.Router();

// Простой маршрут для тестирования
router.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Users route works!'
  });
});

module.exports = router;