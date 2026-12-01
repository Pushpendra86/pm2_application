
import { Request, Response } from "express";
import { IncidentsService } from "../services/incidents.services.js";
import { STATUS_CODE } from "../constant/status.code.js";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export class IncidentsController {
  constructor(private readonly incidentService: IncidentsService) { }

  // Get all incidents
  async getIncidentDetails(req: Request, res: Response) {
    try {
      const data = await this.incidentService.getIncidentDetailsService();

      if (!data || data.length === 0) {
        return res.status(STATUS_CODE.NOT_FOUND).json({
          success: false,
          message: "Data not found",
        });
      }

      return res.status(STATUS_CODE.SUCCESS).json({
        success: true,
        message: "Data fetched successfully",
        data,
      });

    } catch (error) {
      console.error("Internal server error:", error);

      return res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: "Internal server error",
      });
    }
  }

  // Get single incident
  async getOneIncidents(req: Request, res: Response) {
    try {
      const { id } = req.params;

      if (typeof id !== "string" || !UUID_REGEX.test(id)) {
        return res.status(STATUS_CODE.BAD_REQUEST).json({
          success: false,
          message: "Invalid incident ID",
        });
      }

      const data = await this.incidentService.getOneIncidentsService(id);

      if (!data) {
        return res.status(STATUS_CODE.NOT_FOUND).json({
          success: false,
          message: "Incident not found",
        });
      }

      return res.status(STATUS_CODE.SUCCESS).json({
        success: true,
        message: "Incident fetched successfully",
        data,
      });

    } catch (error) {
      console.error(error);

      return res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: "Internal server error",
      });
    }
  }

  // Acknowledge incident
  async updateAcknowledge(req: Request, res: Response) {
    try {
      const { id } = req.params;

      if (typeof id !== "string" || !UUID_REGEX.test(id)) {
        return res.status(STATUS_CODE.BAD_REQUEST).json({
          success: false,
          message: "Invalid incident ID",
        });
      }

      const data = await this.incidentService.updateAcknowledgeService(id);

      return res.status(STATUS_CODE.SUCCESS).json({
        success: true,
        message: "Incident acknowledged successfully",
        data,
      });

    } catch (error) {
      if (error instanceof Error && error.message === "Incident not found") {
        return res.status(STATUS_CODE.NOT_FOUND).json({
          success: false,
          message: "Incident not found",
        });
      }

      console.error(error);

      return res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: "Unable to acknowledge incident",
      });
    }
  }

  // Resolve incident
  async updateResolve(req: Request, res: Response) {
    try {
      const { id } = req.params;

      if (typeof id !== "string" || !UUID_REGEX.test(id)) {
        return res.status(STATUS_CODE.BAD_REQUEST).json({
          success: false,
          message: "Invalid incident ID",
        });
      }

      const data = await this.incidentService.updateResolveService(id);

      return res.status(STATUS_CODE.SUCCESS).json({
        success: true,
        message: "Incident resolved successfully",
        data,
      });

    } catch (error) {
      if (error instanceof Error && error.message === "Incident not found") {
        return res.status(STATUS_CODE.NOT_FOUND).json({
          success: false,
          message: "Incident not found",
        });
      }

      console.error(error);

      return res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: "Unable to resolve incident",
      });
    }
  }
}
