import { Request, Response } from "express";
import { EventService } from "../services/event.services.js";
import { STATUS_CODE } from "../constant/status.code.js";

const validSeverities = ["INFO", "WARNING", "HIGH", "CRITICAL"] as const;
type EventSeverity = (typeof validSeverities)[number];

const isEventSeverity = (value: unknown): value is EventSeverity =>
  validSeverities.some((severity) => severity === value);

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
      const {
        eventId,
        service,
        eventType,
        severity,
        message,
        metadata,
        occurredAt,
      } = req.body ?? {};

      const occurredAtDate =
        typeof occurredAt === "string" ? new Date(occurredAt) : null;

      if (
        typeof eventId !== "string" ||
        !eventId.trim() ||
        typeof service !== "string" ||
        !service.trim() ||
        typeof eventType !== "string" ||
        !eventType.trim() ||
        !isEventSeverity(severity) ||
        typeof message !== "string" ||
        !message.trim() ||
        !occurredAtDate ||
        Number.isNaN(occurredAtDate.getTime()) ||
        (metadata !== undefined &&
          (metadata === null ||
            typeof metadata !== "object" ||
            Array.isArray(metadata)))
      ) {
        res.status(STATUS_CODE.BAD_REQUEST).json({
          success: false,
          message: "Invalid event payload",
        });
        return;
      }

      const data = await this.eventService.createEventService(
        eventId,
        service,
        eventType,
        severity,
        message,
        metadata ?? {},
        occurredAtDate,
      );

      res.status(STATUS_CODE.CREATED).json({
        success: true,
        message: "Event created successfully",
        data,
      });
    } catch (error) {
      const errObj =
        typeof error === "object" && error !== null
          ? (error as { code?: unknown; driverError?: { code?: unknown } })
          : null;
      const pgCode = errObj?.driverError?.code ?? errObj?.code;

      // validation for duplication check
      if (pgCode === "23505") {
        res.status(STATUS_CODE.CONFLICT).json({
          success: false,
          message: "Event with this eventId already exists",
        });
        return;
      }

      console.error("Create event error:", error);
      res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: "Internal server error",
      });
    }
  }
}