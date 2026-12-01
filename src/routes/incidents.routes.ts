import { Router } from "express";
import { incidentsController } from "../depencencyInjeciton/container.js";

const app = Router();

// •	GET /api/incidents
app.get("/", (req, res) => {
  incidentsController.getIncidentDetails(req, res)
})

// •	GET /api/incidents/:id
app.get("/:id", (req, res) => {
  incidentsController.getOneIncidents(req, res)
})

// •	PATCH /api/incidents/:id/acknowledge
app.patch("/:id/acknowledge", (req, res) => {
  incidentsController.updateAcknowledge(req, res)
})

// •	PATCH /api/incidents/:id/resolve
app.patch("/:id/resolve", (req, res) => {
  incidentsController.updateResolve(req, res)
})

export default app;