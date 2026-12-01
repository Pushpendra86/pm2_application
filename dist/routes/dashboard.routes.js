import { Router } from "express";
import { dashboardController } from "../depencencyInjeciton/container.js";
const router = Router();
router.get("/overview", (req, res) => {
    dashboardController.getDashboardOverview(req, res);
});
export default router;
