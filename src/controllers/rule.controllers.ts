
import { Request, Response } from "express";
import { RuleService } from "../services/rule.services.js";
import { STATUS_CODE } from "../constant/status.code.js";

export class RuleController {
  constructor(private readonly ruleService: RuleService) { }

  // Create Rule
  async createRule(req: Request, res: Response): Promise<void> {
    try {
      const data = await this.ruleService.createRuleService(req.body);

      res.status(STATUS_CODE.CREATED).json({
        success: true,
        message: "Rule created successfully",
        data,
      });

    } catch (error) {
      console.error("Create rule error:", error);

      res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: "Internal server error",
      });
    }
  }

  // Update Rule
  async updateRule(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      if (!id || Array.isArray(id)) {
        res.status(400).json({
          success: false,
          message: "Invalid rule ID",
        });
        return;
      }

      const data = await this.ruleService.updateRuleService(id, req.body);

      if (!data) {
        res.status(STATUS_CODE.NOT_FOUND).json({
          success: false,
          message: "Rule not found",
        });
        return;
      }

      res.status(STATUS_CODE.SUCCESS).json({
        success: true,
        message: "Rule updated successfully",
        data,
      });

    } catch (error) {
      console.error("Update rule error:", error);

      res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: "Internal server error",
      });
    }
  }

  // Get Rule Details
  async getRuleDetails(req: Request, res: Response): Promise<void> {
    try {
      const data = await this.ruleService.getRuleDetailsService();

      res.status(STATUS_CODE.SUCCESS).json({
        success: true,
        message: "Rules fetched successfully",
        data,
      });

    } catch (error) {
      console.error("Get rules error:", error);

      res.status(STATUS_CODE.INTERNAL_SERVER_ERROR).json({
        success: false,
        message: "Internal server error",
      });
    }
  }
}
