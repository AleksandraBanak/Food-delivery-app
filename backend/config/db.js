import mongoose from "mongoose";

const uri = 'mongodb://localhost:27017/food-del';

export const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/food-del');
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('❌ Connection error:', error);
    process.exit(1); 
  }
}
