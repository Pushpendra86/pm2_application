import { Router } from "express";
import { ruleController } from "../depencencyInjeciton/container.js";

const app = Router();

// •	POST /api/rules
app.post("/", (req, res) => {
  ruleController.createRule(req, res);
})

// •	PATCH /api/rules/:id
app.patch("/:id", (req, res) => {
  ruleController.updateRule(req, res);
})

// •	GET /api/rules
app.get("/", (req, res) => {
  ruleController.getRuleDetails(req, res);
})

export default app;