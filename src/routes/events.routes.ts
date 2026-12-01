import { Router } from "express"
import { eventController } from "../depencencyInjeciton/container.js";

const router = Router();

router.post("/", (req, res) => {
  eventController.createEvent(req, res);
})

export default router;


