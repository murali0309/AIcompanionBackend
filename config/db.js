import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const connectDB = async () => {
  try {
    const MONGO_URI = process.env.MONGO_URI;
    
    if (!MONGO_URI) {
      throw new Error('MONGO_URI is not defined in environment variables');
    }

    const conn = await mongoose.connect(MONGO_URI);
    
    console.log('✅ Connected to MongoDB Atlas successfully!');
    console.log(`🗄️  Database: ${conn.connection.name}`);
    console.log(`🔌 Host: ${conn.connection.host}`);
    console.log(`🚀 Port: ${conn.connection.port}`);
    
    return conn;
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1);
  }
};

export default connectDB;

