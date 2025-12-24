import mongoose from "mongoose";
import log from "./logger.js";

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    log("success", "MongoDB connected successfully");
  } catch (error) {
    log("error", "MongoDB connection failed");
    process.exit(1);
  }
};

export default connectDB;
