import "reflect-metadata";
import "dotenv/config";
import app from "./app.js";
import "./config/bullmq.js";
import { AppDataSource } from "./datasource/datasource.js";


const PORT = Number(process.env.PORT) || 5000;

const initialization = async (): Promise<void> => {
  try {
    // Database connection
    await AppDataSource.initialize();

    console.log("Database connected successfully");

    // Start Express server
    const server = app.listen(PORT, () => {
      console.log(`Server is running on port: ${PORT}`);
    });

    server.on("error", (error) => {
      console.error("Failed to start the server:", error);
      process.exit(1);
    });

  } catch (error) {
    console.error("Application initialization failed:", error);
    process.exit(1);
  }
};

initialization();
