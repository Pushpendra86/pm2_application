import { Router } from "express";
import { adminController } from "../depencencyInjeciton/container.js";
const router = Router();
router.post("/createAdmin", (req, res) => {
    adminController.createAdmin(req, res);
});
// router.delete("/deleteAdmin", deleteAdminController);
// router.patch("/updateAdmin", updateAdminController);
// router.get("/getAdmin", getAdminListController);
export default router;
