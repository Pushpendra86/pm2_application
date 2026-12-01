import { Redis } from "ioredis";
import { config } from "./database.js";

const redis = new Redis({
  host: config.REDIS.HOST,
  port: config.REDIS.PORT,
  password: config.REDIS.PASSWORD || undefined,
  maxRetriesPerRequest: null, // Add this
});

redis.on("connect", () => {
  console.log("Redis connected successfully");
});

redis.on("error", (error) => {
  console.error("Redis connection error:", error);
});

export default redis;