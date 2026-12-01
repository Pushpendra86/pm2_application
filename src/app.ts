import express from "express";
import cors from "cors"
import helmet from "helmet";
import { rateLimiter } from "./middleware/rate-limiter.js";
import router from "./routes/index.js"

const app = express();

// Security
app.use(helmet());

//middleware
app.use(cors({
  origin: "localhost",
  credentials: true,
  methods: ["GET", "POST", "PATCH", "UPDATE", "DELETE"]
}))

// body parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", rateLimiter, router);

export default app
