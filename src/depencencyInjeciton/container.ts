import { DashboardController } from "../controllers/dashboard.controller.js";
import { EventController } from "../controllers/events.controllers.js";
import { IncidentsController } from "../controllers/incidents.controllers.js";
import { RuleController } from "../controllers/rule.controllers.js";
import { AppDataSource } from "../datasource/datasource.js";
import { DashboardService } from "../services/dashboard.service.js";
import { EventService } from "../services/event.services.js";
import { IncidentsService } from "../services/incidents.services.js";
import { RuleService } from "../services/rule.services.js";


const eventService = new EventService(AppDataSource);
export const eventController = new EventController(eventService);

const ruleService = new RuleService(AppDataSource);
export const ruleController = new RuleController(ruleService);

const incidentsService = new IncidentsService(AppDataSource);
export const incidentsController = new IncidentsController(incidentsService);

const dashboardService = new DashboardService(AppDataSource);
export const dashboardController = new DashboardController(dashboardService);