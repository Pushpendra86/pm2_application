import { STATUS_CODE } from "../constant/status.code.js";
export class IncidentsController {
    incidentService;
    constructor(incidentService) {
        this.incidentService = incidentService;
    }
    // Get all incidents
    async getIncidentDetails(req, res) {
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
        }
        catch (error) {
            console.error("Internal server error:", error);
            return res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
                success: false,
                message: "Internal server error",
            });
        }
    }
    // Get single incident
    async getOneIncidents(req, res) {
        try {
            const { id } = req.params;
            if (typeof id !== "string") {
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
        }
        catch (error) {
            console.error(error);
            return res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
                success: false,
                message: "Internal server error",
            });
        }
    }
    // Acknowledge incident
    async updateAcknowledge(req, res) {
        try {
            const { id } = req.params;
            if (typeof id !== "string") {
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
        }
        catch (error) {
            console.error(error);
            return res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
                success: false,
                message: "Unable to acknowledge incident",
            });
        }
    }
    // Resolve incident
    async updateResolve(req, res) {
        try {
            const { id } = req.params;
            if (typeof id !== "string") {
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
        }
        catch (error) {
            console.error(error);
            return res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
                success: false,
                message: "Unable to resolve incident",
            });
        }
    }
}
