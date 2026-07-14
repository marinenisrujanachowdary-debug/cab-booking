const Admin = require('../models/AdminSchema');
const User = require('../models/UserSchema');
const Car = require('../models/CarSchema');
const Booking = require('../models/MyBookingSchema');
const jwt = require('jsonwebtoken');

// Generate Token Helper
const generateToken = (id, role, email) => {
  return jwt.sign({ id, role, email }, process.env.JWT_SECRET, {
    expiresIn: '7d',
  });
};

// @desc    Register a new Admin
// @route   POST /admin/register
// @access  Public (Normally protected or code-restricted, but open register is requested)
const registerAdmin = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'All fields (name, email, password) are required',
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters long',
      });
    }

    const adminExists = await Admin.findOne({ email });
    if (adminExists) {
      return res.status(400).json({
        success: false,
        message: 'Admin with this email already exists',
      });
    }

    const admin = await Admin.create({
      name,
      email,
      password,
    });

    if (admin) {
      res.status(201).json({
        success: true,
        message: 'Admin registered successfully',
        data: {
          _id: admin._id,
          name: admin.name,
          email: admin.email,
          role: admin.role,
          token: generateToken(admin._id, 'admin', admin.email),
        },
      });
    } else {
      res.status(400).json({
        success: false,
        message: 'Invalid admin data provided',
      });
    }
  } catch (error) {
    console.error('Register Admin Error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error during admin registration',
    });
  }
};

// @desc    Admin login & get token
// @route   POST /admin/login
// @access  Public
const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required',
      });
    }

    const admin = await Admin.findOne({ email });
    if (!admin) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    const isMatch = await admin.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    res.json({
      success: true,
      message: 'Admin login successful',
      data: {
        _id: admin._id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
        token: generateToken(admin._id, admin.role, admin.email),
      },
    });
  } catch (error) {
    console.error('Login Admin Error:', error);
    res.status(500).json({
      success: false,
      message: error.message || 'Server error during admin login',
    });
  }
};

// @desc    Get Admin Dashboard Stats
// @route   GET /admin/dashboard
// @access  Private/Admin
const getDashboardStats = async (req, res) => {
  try {
    // Count stats
    const totalUsers = await User.countDocuments({});
    const totalCars = await Car.countDocuments({});
    const totalBookings = await Booking.countDocuments({});

    // Calculate revenue (sum price of completed or confirmed bookings)
    // First retrieve completed bookings and join with car to sum values,
    // or calculate based on dummy price or exact calculations if available.
    // Let's do a simple calculation: fetch bookings and sum up (or aggregate).
    const bookings = await Booking.find({}).populate('carId');
    
    let totalRevenue = 0;
    // For simplicity, we can multiply the number of bookings by an average or look up booking specifics.
    // We will calculate exact revenue if we have route distance or just a flat trip rate.
    // Let's calculate: base booking revenue could be calculated from pricePerKm * arbitrary km (say 15km average per trip)
    // or if we have booking distance. Let's assume a default trip length of 15km for revenue estimation,
    // or we can just count complete bookings. Let's make an estimation or check details:
    bookings.forEach((booking) => {
      if (booking.status === 'Confirmed' || booking.status === 'Completed') {
        if (booking.carId && booking.carId.pricePerKm) {
          totalRevenue += booking.carId.pricePerKm * 15; // Assume 15km average
        } else {
          totalRevenue += 150; // Fallback flat rate
        }
      }
    });

    // Recent Bookings (fetch latest 5)
    const recentBookings = await Booking.find({})
      .populate('userId', 'name email phone')
      .populate('carId', 'name model plateNumber pricePerKm')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        stats: {
          totalUsers,
          totalCars,
          totalBookings,
          totalRevenue: Math.round(totalRevenue),
        },
        recentBookings,
      },
    });
  } catch (error) {
    console.error('Get Dashboard Stats Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving dashboard statistics',
    });
  }
};

module.exports = {
  registerAdmin,
  loginAdmin,
  getDashboardStats,
};
