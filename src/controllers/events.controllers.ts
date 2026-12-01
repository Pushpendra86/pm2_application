import { Request, Response } from "express";
import { EventService } from "../services/event.services.js";
import { STATUS_CODE } from "../constant/status.code.js";

export class EventController {
  constructor(private readonly eventService: EventService) { }

  /** {
  "eventId": "evt-10001",
  "service": "payment-service",
  "eventType": "PAYMENT_FAILURE",
  "severity": "CRITICAL",
  "message": "Payment gateway request failed",
  "metadata": {
    "gateway": "example-gateway"
  },
  "occurredAt": "2026-12-01T10:15:00.000Z"
}

   */
  async createEvent(req: Request, res: Response): Promise<void> {
    try {
      const { eventId, service, eventType, severity, message, medataData, occurredAt } = req.body

      if (!eventId && !service && !eventType && !severity && !message && !medataData && !occurredAt) {
        res.status(STATUS_CODE.BAD_REQUEST).json({ sucess: false, message: "please fill the required fields" })
      }

      const data = await this.eventService.createEventService(eventId, service, eventType, severity, message, medataData, occurredAt);

      res.status(201).json({ sucess: true, message: "event created successfully", data });
    } catch (error) {
      res.status(500).json({ success: false, message: "internal server error" });
    }
  }
}