const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  try {
    console.log('Connecting to local MongoDB service...');
    // Attempt local database connection with a fast 2-second timeout
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 2000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(
      `Local MongoDB service connection failed (${error.message}).`
    );
    console.log('Starting dynamic in-memory MongoDB Server as fallback...');
    
    try {
      // Initialize in-memory database server
      const mongoServer = await MongoMemoryServer.create();
      const mongoUri = mongoServer.getUri();
      
      const conn = await mongoose.connect(mongoUri);
      console.log(`In-Memory MongoDB Connected: ${conn.connection.host}`);
      console.log(`Database URI: ${mongoUri}`);
    } catch (memError) {
      console.error(`In-Memory MongoDB initiation failed: ${memError.message}`);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
