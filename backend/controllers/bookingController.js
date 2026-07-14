const mongoose = require('mongoose');
const Booking = require('../models/MyBookingSchema');
const Car = require('../models/CarSchema');
const User = require('../models/UserSchema');

// @desc    Create a new booking
// @route   POST /booking
// @access  Private
const createBooking = async (req, res) => {
  try {
    const { carId, pickup, drop, bookingDate } = req.body;

    if (!carId || !pickup || !drop || !bookingDate) {
      return res.status(400).json({
        success: false,
        message: 'All fields (carId, pickup, drop, bookingDate) are required',
      });
    }

    if (!mongoose.Types.ObjectId.isValid(carId)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Car ID format',
      });
    }

    // Check if the car exists and is available
    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found',
      });
    }

    if (car.status !== 'Available') {
      return res.status(400).json({
        success: false,
        message: `Car is currently ${car.status.toLowerCase()} and cannot be booked`,
      });
    }

    const booking = await Booking.create({
      userId: req.user.id,
      carId,
      pickup,
      drop,
      bookingDate: new Date(bookingDate),
      status: 'Pending',
    });

    res.status(201).json({
      success: true,
      message: 'Booking request submitted successfully',
      data: booking,
    });
  } catch (error) {
    console.error('Create Booking Error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error creating booking request',
    });
  }
};

// @desc    Get bookings for logged-in user
// @route   GET /booking/user
// @access  Private
const getUserBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.user.id })
      .populate('carId')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    console.error('Get User Bookings Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving your bookings',
    });
  }
};

// @desc    Get all bookings (Admin view)
// @route   GET /booking
// @access  Private/Admin
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({})
      .populate('userId', 'name email phone')
      .populate('carId')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    console.error('Get All Bookings Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving bookings list',
    });
  }
};

// @desc    Update booking status (Confirm / Cancel / Complete)
// @route   PUT /booking/:id
// @access  Private
const updateBookingStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body; // 'Pending', 'Confirmed', 'Cancelled', 'Completed'

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Booking ID format',
      });
    }

    if (!status || !['Pending', 'Confirmed', 'Cancelled', 'Completed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status type. Allowed: Pending, Confirmed, Cancelled, Completed',
      });
    }

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    // Authorization: users can only cancel their own bookings, admins can change status of any booking
    if (req.user.role !== 'admin' && req.user.id !== booking.userId.toString()) {
      return res.status(403).json({
        success: false,
        message: 'Access denied: Unauthorized to edit this booking',
      });
    }

    // If user is canceling, enforce cancel status
    if (req.user.role !== 'admin' && status !== 'Cancelled') {
      return res.status(403).json({
        success: false,
        message: 'Access denied: Users can only cancel bookings',
      });
    }

    const previousStatus = booking.status;
    booking.status = status;
    await booking.save();

    // Side-effects on the Car status
    const car = await Car.findById(booking.carId);
    if (car) {
      if (status === 'Confirmed') {
        car.status = 'Booked';
        await car.save();
      } else if (status === 'Completed' || status === 'Cancelled') {
        // If it was confirmed and now canceled/completed, release the car
        if (previousStatus === 'Confirmed' || car.status === 'Booked') {
          car.status = 'Available';
          await car.save();
        }
      }
    }

    res.json({
      success: true,
      message: `Booking status updated to ${status}`,
      data: booking,
    });
  } catch (error) {
    console.error('Update Booking Status Error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error updating booking status',
    });
  }
};

// @desc    Delete booking (Admin only)
// @route   DELETE /booking/:id
// @access  Private/Admin
const deleteBooking = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Booking ID format',
      });
    }

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    // Release the car if deleted while active
    if (booking.status === 'Confirmed') {
      const car = await Car.findById(booking.carId);
      if (car) {
        car.status = 'Available';
        await car.save();
      }
    }

    await Booking.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Booking deleted successfully from records',
    });
  } catch (error) {
    console.error('Delete Booking Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error deleting booking record',
    });
  }
};

module.exports = {
  createBooking,
  getUserBookings,
  getAllBookings,
  updateBookingStatus,
  deleteBooking,
};
