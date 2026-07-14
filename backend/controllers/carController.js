const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const Car = require('../models/CarSchema');

// Helper to delete local file if update/delete happens
const deleteLocalImage = (imagePath) => {
  if (!imagePath) return;
  // If imagePath is relative like 'uploads/filename.jpg', construct absolute path
  const absolutePath = path.join(__dirname, '..', imagePath);
  fs.unlink(absolutePath, (err) => {
    if (err) {
      console.error(`Failed to delete local image at ${absolutePath}:`, err.message);
    } else {
      console.log(`Successfully deleted local image at ${absolutePath}`);
    }
  });
};

// @desc    Create a new car
// @route   POST /cars
// @access  Private/Admin
const createCar = async (req, res) => {
  try {
    const { name, model, plateNumber, seats, fuelType, pricePerKm, status } = req.body;

    if (!name || !model || !plateNumber || !seats || !fuelType || !pricePerKm) {
      // If a file was uploaded but validation failed, delete it
      if (req.file) {
        deleteLocalImage(`uploads/${req.file.filename}`);
      }
      return res.status(400).json({
        success: false,
        message: 'All fields (name, model, plateNumber, seats, fuelType, pricePerKm) are required',
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'Car image file upload is required',
      });
    }

    // Check unique plate number
    const plateExists = await Car.findOne({ plateNumber });
    if (plateExists) {
      deleteLocalImage(`uploads/${req.file.filename}`);
      return res.status(400).json({
        success: false,
        message: 'Car with this plate number already exists',
      });
    }

    const carImage = `uploads/${req.file.filename}`;

    const car = await Car.create({
      name,
      model,
      plateNumber,
      seats: Number(seats),
      fuelType,
      pricePerKm: Number(pricePerKm),
      image: carImage,
      status: status || 'Available',
    });

    res.status(201).json({
      success: true,
      message: 'Car added successfully',
      data: car,
    });
  } catch (error) {
    console.error('Create Car Error:', error);
    if (req.file) {
      deleteLocalImage(`uploads/${req.file.filename}`);
    }
    res.status(500).json({
      success: false,
      message: error.message || 'Server error creating car',
    });
  }
};

// @desc    Get all cars
// @route   GET /cars
// @access  Public
const getAllCars = async (req, res) => {
  try {
    const cars = await Car.find({}).sort({ createdAt: -1 });
    res.json({
      success: true,
      count: cars.length,
      data: cars,
    });
  } catch (error) {
    console.error('Get All Cars Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving cars list',
    });
  }
};

// @desc    Get single car by ID
// @route   GET /cars/:id
// @access  Public
const getCarById = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Car ID format',
      });
    }

    const car = await Car.findById(id);
    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found',
      });
    }

    res.json({
      success: true,
      data: car,
    });
  } catch (error) {
    console.error('Get Car By ID Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error retrieving car details',
    });
  }
};

// @desc    Update car details
// @route   PUT /cars/:id
// @access  Private/Admin
const updateCar = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      if (req.file) {
        deleteLocalImage(`uploads/${req.file.filename}`);
      }
      return res.status(400).json({
        success: false,
        message: 'Invalid Car ID format',
      });
    }

    const car = await Car.findById(id);
    if (!car) {
      if (req.file) {
        deleteLocalImage(`uploads/${req.file.filename}`);
      }
      return res.status(404).json({
        success: false,
        message: 'Car not found',
      });
    }

    const { name, model, plateNumber, seats, fuelType, pricePerKm, status } = req.body;

    if (plateNumber && plateNumber !== car.plateNumber) {
      const plateExists = await Car.findOne({ plateNumber });
      if (plateExists) {
        if (req.file) {
          deleteLocalImage(`uploads/${req.file.filename}`);
        }
        return res.status(400).json({
          success: false,
          message: 'Car with this plate number already exists',
        });
      }
      car.plateNumber = plateNumber;
    }

    car.name = name || car.name;
    car.model = model || car.model;
    car.seats = seats ? Number(seats) : car.seats;
    car.fuelType = fuelType || car.fuelType;
    car.pricePerKm = pricePerKm ? Number(pricePerKm) : car.pricePerKm;
    car.status = status || car.status;

    // Handle new image upload
    if (req.file) {
      const oldImage = car.image;
      car.image = `uploads/${req.file.filename}`;
      // Clean up the old image file
      deleteLocalImage(oldImage);
    }

    const updatedCar = await car.save();

    res.json({
      success: true,
      message: 'Car updated successfully',
      data: updatedCar,
    });
  } catch (error) {
    console.error('Update Car Error:', error);
    if (req.file) {
      deleteLocalImage(`uploads/${req.file.filename}`);
    }
    res.status(500).json({
      success: false,
      message: error.message || 'Server error updating car details',
    });
  }
};

// @desc    Delete car
// @route   DELETE /cars/:id
// @access  Private/Admin
const deleteCar = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid Car ID format',
      });
    }

    const car = await Car.findById(id);
    if (!car) {
      return res.status(404).json({
        success: false,
        message: 'Car not found',
      });
    }

    // Delete associated image file
    deleteLocalImage(car.image);

    await Car.findByIdAndDelete(id);

    res.json({
      success: true,
      message: 'Car deleted successfully',
    });
  } catch (error) {
    console.error('Delete Car Error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error deleting car',
    });
  }
};

module.exports = {
  createCar,
  getAllCars,
  getCarById,
  updateCar,
  deleteCar,
};
