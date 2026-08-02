import mongoose from "mongoose";
import config from "./env.config.js";

export const connectDb = async () => {
  try {
    await mongoose.connect(config.MONGO_URI);
    console.log("Database connected successfully (✓)");
  } catch (error) {
    console.error("Error connecting to database:", error);
    process.exit(1); // Exit the process with an error code
  }
};
