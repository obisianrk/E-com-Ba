import mongoose from 'mongoose';

const MONGO_URI =
  process.env.MONGO_URI ||
  'mongodb+srv://kalakala7188_db_user:P3tYkf3Ln5F6Th8n@cluster0.ziqcugn.mongodb.net/E-com';

  export const connectDB = async (): Promise<void> => {
    try {
      console.log("Connecting to MongoDB...");
  
      await mongoose.connect(MONGO_URI);
  
      console.log("MongoDB connected:", mongoose.connection.host);
    } catch (error) {
      console.error("MongoDB connection error:", error);
    }
  
    mongoose.connection.on("error", (err) => {
      console.log("Mongoose runtime error:", err);
    });
  };
  