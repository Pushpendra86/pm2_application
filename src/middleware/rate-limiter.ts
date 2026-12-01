import type { RequestHandler } from "express";
import { Redis } from "ioredis";

const redis = new Redis();

export const rateLimiter: RequestHandler = async (
  req,
  res,
  next
) => {
  try {
    const key = `rate-limit:${req.ip}`;
    const limit = 5;
    const window = 60;

    const count = await redis.incr(key);

    if (count === 1) {
      await redis.expire(key, window);
    }

    if (count > limit) {
      res.status(429).json({
        message: "Too many requests",
      });
      return;
    }

    next();
  } catch (error) {
    next(error);
  }
};