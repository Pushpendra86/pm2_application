import dotenv from "dotenv";
dotenv.config();
export const config = {
    PORT: Number(process.env.PORT) || 5000,
    DATABSE: {
        HOST: process.env.DB_HOST || "localhost",
        PORT: Number(process.env.DB_PORT) || 5432,
        USER: process.env.DB_USER || "postgres",
        PASSWORD: process.env.DB_PASSWORD || "",
        DATABASE: process.env.DB_NAME || "my_database",
    },
    JWT: {
        SECRET: process.env.JWT_SECRET || "",
        EXPIRES_IN: process.env.JWT_EXPIRES_IN || "1d",
    },
    REDIS: {
        HOST: process.env.REDIS_HOST || "127.0.0.1",
        PORT: Number(process.env.REDIS_PORT) || 6379,
        PASSWORD: process.env.REDIS_PASSWORD || "",
    }
};
