const express = require('express');
const router = express.Router();
const {
  createBooking,
  getUserBookings,
  getAllBookings,
  updateBookingStatus,
  deleteBooking,
} = require('../controllers/bookingController');
const { protect, adminOnly } = require('../middlewares/authMiddleware');

// Bookings are protected for logged-in users or admins
router.post('/', protect, createBooking);
router.get('/user', protect, getUserBookings);

// Admin-only bookings retrieval and deletion
router.get('/', protect, adminOnly, getAllBookings);
router.delete('/:id', protect, adminOnly, deleteBooking);

// Edit status (Both user and admin can access, controller checks specific authorization rules)
router.put('/:id', protect, updateBookingStatus);

module.exports = router;
