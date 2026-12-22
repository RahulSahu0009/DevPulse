import {env} from "./config/env.js";
import { connectDB} from "./config/db.js";

const startServer = async (): Promise<void> => {
  try {
    await connectDB();

    console.log("server is new boost");

    console.log(env.PORT);
    console.log(env.NODE_ENV);
  } catch (error) {
    console.error("Error starting server:", error);
  }
}

void startServer();

