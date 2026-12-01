import { Queue, Worker } from "bullmq";
import redis from "./redis.js";

// Queue
const notificationQueue = new Queue("notification", {
  connection: redis,
});

// Add notification job
export const addNotification = async (data: {
  incidentId: string;
  message: string;
  severity: string;
}) => {
  const job = await notificationQueue.add("send-notification", data);
  return job;
};

// Worker (use a dedicated Redis connection separate from Queue)
const workerConnection = redis.duplicate();
workerConnection.on("error", (error) => {
  console.error("BullMQ worker Redis error:", error);
});

const notificationWorker = new Worker(
  "notification",
  async (job) => {
    console.log("Processing notification:", job.data);

    // TODO: Send email or SMS notification
    console.log("Notification processed successfully");
  },
  {
    connection: workerConnection,
  }
);

// Events
notificationQueue.on("error", (error) => {
  console.error("Notification queue error:", error.message);
});

notificationWorker.on("completed", (job) => {
  console.log(`Job ${job.id} completed`);
});

notificationWorker.on("failed", (job, error) => {
  console.error(`Job ${job?.id} failed:`, error.message);
});

notificationWorker.on("error", (error) => {
  console.error("Notification worker error:", error.message);
});

export { notificationQueue, notificationWorker };
