import { Event } from "../entities/event.entity.js";
import { Incident } from "../entities/incident.entity.js";
export class DashboardService {
    dataSource;
    constructor(dataSource) {
        this.dataSource = dataSource;
    }
    async getDashboardOverviewService() {
        const eventRepository = this.dataSource.getRepository(Event);
        const incidentRepository = this.dataSource.getRepository(Incident);
        const [totalEvents, totalIncidents, openIncidents, acknowledgedIncidents, resolvedIncidents, criticalIncidents, highIncidents, recentIncidents, recentEvents,] = await Promise.all([
            eventRepository.count(),
            incidentRepository.count(),
            incidentRepository.count({
                where: { status: "OPEN" },
            }),
            incidentRepository.count({
                where: { status: "ACKNOWLEDGED" },
            }),
            incidentRepository.count({
                where: { status: "RESOLVED" },
            }),
            incidentRepository.count({
                where: { severity: "CRITICAL" },
            }),
            incidentRepository.count({
                where: { severity: "HIGH" },
            }),
            incidentRepository.find({
                order: { createdAt: "DESC" },
                take: 5,
            }),
            eventRepository.find({
                order: { occurredAt: "DESC" },
                take: 5,
            }),
        ]);
        return {
            totalEvents,
            totalIncidents,
            openIncidents,
            acknowledgedIncidents,
            resolvedIncidents,
            criticalIncidents,
            highIncidents,
            recentIncidents,
            recentEvents,
        };
    }
}
