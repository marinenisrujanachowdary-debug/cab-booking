const express = require('express');
const router = express.Router();
const {
  createCar,
  getAllCars,
  getCarById,
  updateCar,
  deleteCar,
} = require('../controllers/carController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/multer');

// Public routes (users and admins can view cars)
router.get('/', getAllCars);
router.get('/:id', getCarById);

// Admin-only routes (add/edit/delete cars, upload.single parses multi-part image data)
router.post('/', protect, adminOnly, upload.single('image'), createCar);
router.put('/:id', protect, adminOnly, upload.single('image'), updateCar);
router.delete('/:id', protect, adminOnly, deleteCar);

module.exports = router;
