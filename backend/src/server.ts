import { createApp } from "./app.js";
import {env} from "./config/env.js";
import { connectDB , disconnectDB} from "./config/db.js";

const startServer = async (): Promise<void> => {
  try {
    await connectDB();

    const app = createApp();

    const server = app.listen(env.PORT, () => {
      console.log(`Server is running on port ${env.PORT}`);
    });

    const shutdown = async (signal: string): Promise<void> => {
        console.log(`Received ${signal}. Closing server...`);

        server.close(async (error) => {
          if (error) {
            console.error("HTTP server shutdown failed:", error);
            process.exit(1);
          }

          try {
            await disconnectDB();
            console.log("MongoDB disconnected. shutdown complete");
            process.exit(0);
          } catch (dbError) {
            console.error("dtabase shutdown failed:", dbError);
            process.exit(1);
          }
        });
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (error) {
    console.error("Error starting server:", error);
    process.exit(1);
  }
}

void startServer();

