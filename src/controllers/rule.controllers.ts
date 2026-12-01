
import { Request, Response } from "express";
import { RuleService } from "../services/rule.services.js";
import { STATUS_CODE } from "../constant/status.code.js";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const validRuleSeverities = ["WARNING", "HIGH", "CRITICAL"] as const;
type RuleSeverity = (typeof validRuleSeverities)[number];

const isRuleSeverity = (value: unknown): value is RuleSeverity =>
  validRuleSeverities.some((severity) => severity === value);

const isPositiveInt = (value: unknown): value is number =>
  typeof value === "number" && Number.isInteger(value) && value > 0;

const parseRuleUpdates = (body: unknown): Record<string, unknown> | null => {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return null;
  }

  const {
    service,
    eventType,
    thresholdCount,
    timeWindowSeconds,
    incidentSeverity,
    isEnabled,
  } = body as Record<string, unknown>;

  const updates: Record<string, unknown> = {};

  if (service !== undefined) {
    if (typeof service !== "string" || !service.trim()) return null;
    updates.service = service.trim();
  }
  if (eventType !== undefined) {
    if (typeof eventType !== "string" || !eventType.trim()) return null;
    updates.eventType = eventType.trim();
  }
  if (thresholdCount !== undefined) {
    if (!isPositiveInt(thresholdCount)) return null;
    updates.thresholdCount = thresholdCount;
  }
  if (timeWindowSeconds !== undefined) {
    if (!isPositiveInt(timeWindowSeconds)) return null;
    updates.timeWindowSeconds = timeWindowSeconds;
  }
  if (incidentSeverity !== undefined) {
    if (!isRuleSeverity(incidentSeverity)) return null;
    updates.incidentSeverity = incidentSeverity;
  }
  if (isEnabled !== undefined) {
    if (typeof isEnabled !== "boolean") return null;
    updates.isEnabled = isEnabled;
  }

  return Object.keys(updates).length > 0 ? updates : null;
};

export class RuleController {
  constructor(private readonly ruleService: RuleService) { }

  // Create Rule
  async createRule(req: Request, res: Response): Promise<void> {
    try {
      const {
        service,
        eventType,
        thresholdCount,
        timeWindowSeconds,
        incidentSeverity,
        isEnabled,
      } = req.body ?? {};

      if (
        typeof service !== "string" ||
        !service.trim() ||
        typeof eventType !== "string" ||
        !eventType.trim() ||
        !isPositiveInt(thresholdCount) ||
        !isPositiveInt(timeWindowSeconds) ||
        !isRuleSeverity(incidentSeverity) ||
        (isEnabled !== undefined && typeof isEnabled !== "boolean")
      ) {
        res.status(STATUS_CODE.BAD_REQUEST).json({
          success: false,
          message: "Invalid rule payload",
        });
        return;
      }

      const data = await this.ruleService.createRuleService({
        service: service.trim(),
        eventType: eventType.trim(),
        thresholdCount,
        timeWindowSeconds,
        incidentSeverity,
        ...(isEnabled !== undefined ? { isEnabled } : {}),
      });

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

      if (typeof id !== "string" || !UUID_REGEX.test(id)) {
        res.status(STATUS_CODE.BAD_REQUEST).json({
          success: false,
          message: "Invalid rule ID",
        });
        return;
      }

      const updates = parseRuleUpdates(req.body);
      if (!updates) {
        res.status(STATUS_CODE.BAD_REQUEST).json({
          success: false,
          message: "Invalid rule payload",
        });
        return;
      }

      const data = await this.ruleService.updateRuleService(id, updates);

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
