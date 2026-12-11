
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const connectDB = async () => {
    try {
await mongoose.connect("mongodb://127.0.0.1:27017/studentManagementSystem");    
    console.log("MongoDB connected successfully");
    } catch (error) {
        console.log("Database connection error:", error.message);
        process.exit(1);
    }
};

export default connectDB;
