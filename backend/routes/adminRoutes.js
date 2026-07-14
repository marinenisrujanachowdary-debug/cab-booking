const express = require('express');
const router = express.Router();
const {
  registerAdmin,
  loginAdmin,
  getDashboardStats,
} = require('../controllers/adminController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

// Public routes
router.post('/register', registerAdmin);
router.post('/login', loginAdmin);

// Protected Admin dashboard route
router.get('/dashboard', protect, adminOnly, getDashboardStats);

module.exports = router;
