import { Router } from "express";
import app from "../app.js";
import eventRouter from "./events.routes.js";
import ruleRouter from "./rule.routes.js";
import incidentsRouter from "./incidents.routes.js";
import dashboardRouter from "./dashboard.routes.js"

const router = Router();


router.use("/event", eventRouter)
router.use("/rules", ruleRouter)
router.use("/incidents", incidentsRouter)
router.use("/dashboard", dashboardRouter);




export default router
