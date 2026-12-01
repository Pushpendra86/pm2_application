
import { Router } from "express";
import { dashboardController } from "../depencencyInjeciton/container.js"

const router = Router();

router.get(
  "/stats", (req, res) => {
    dashboardController.getDashboardOverview(req, res)
  }
);

export default router;
