const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'User ID is required'],
  },
  carId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Car',
    required: [true, 'Car ID is required'],
  },
  pickup: {
    type: String,
    required: [true, 'Pickup location is required'],
    trim: true,
  },
  drop: {
    type: String,
    required: [true, 'Drop location is required'],
    trim: true,
  },
  bookingDate: {
    type: Date,
    required: [true, 'Booking date is required'],
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Cancelled', 'Completed'],
    default: 'Pending',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Booking', BookingSchema);
