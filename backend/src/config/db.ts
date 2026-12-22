import mongoose from "mongoose";
import { env} from "./env.js";

mongoose.connection.on("error", (error) => {
  console.error("MongoDB connection error:", error);
});

mongoose.connection.on("disconnected", () => {
  console.warn("mongodb disconnected");
});

export const connectDB = async (): Promise<void> => {
  try {
    const connection = await mongoose.connect(env.MONGODB_URI);

    console.log(`MongoDB connected: ${connection.connection.host}`);
  } catch(error) {
    console.error("MongoDB connection error:", error);
    throw error;
  }
}

export const disconnectDB = async (): Promise<void> => {
      await mongoose.disconnect();
};