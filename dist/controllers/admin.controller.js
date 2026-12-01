export class AdminController {
    adminService;
    constructor(adminService) {
        this.adminService = adminService;
    }
    async createAdmin(req, res) {
        try {
            const result = await this.adminService.createAdmin(req.body);
            res.status(201).json({ sucess: true, message: "admin created successfully" });
        }
        catch (error) {
            res.status(500).json({ success: false, message: "internal server error" });
        }
    }
}
