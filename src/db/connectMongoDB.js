import mongoose from 'mongoose';

export const connectMongoDB = async () => {
  try {
    const mongoUrl = process.env.MONGO_URL;
    console.log('MongoDB username:', new URL(process.env.MONGO_URL).username);
    console.log('MongoDB host:', new URL(process.env.MONGO_URL).host);
    console.log('MongoDB database:', new URL(process.env.MONGO_URL).pathname);
    await mongoose.connect(mongoUrl);
    console.log('✅ MongoDB connection established successfully');
  } catch (error) {
    console.error('❌ Failed to connect to MongoDB:', error.message);
    process.exit(1); // аварійне завершення програми
  }
};
