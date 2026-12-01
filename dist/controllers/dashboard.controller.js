import { STATUS_CODE } from "../constant/status.code.js";
export class DashboardController {
    dashboardService;
    constructor(dashboardService) {
        this.dashboardService = dashboardService;
    }
    async getDashboardOverview(req, res) {
        try {
            const data = await this.dashboardService.getDashboardOverviewService();
            res.status(STATUS_CODE.SUCCESS).json({
                success: true,
                message: "Dashboard data fetched successfully",
                data,
            });
        }
        catch (error) {
            console.error("Dashboard error:", error);
            res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
                success: false,
                message: "Internal server error",
            });
        }
    }
}
