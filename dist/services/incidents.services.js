import { Incident } from "../entities/incident.entity.js";
export class IncidentsService {
    dataSource;
    incidentRepository;
    constructor(dataSource) {
        this.dataSource = dataSource;
        this.incidentRepository = this.dataSource.getRepository(Incident);
    }
    // Get all incidents
    async getIncidentDetailsService() {
        return await this.incidentRepository.find({
            order: {
                createdAt: "DESC",
            },
        });
    }
    // Get single incident
    async getOneIncidentsService(id) {
        return await this.incidentRepository.findOne({
            where: { id },
        });
    }
    // Acknowledge incident
    async updateAcknowledgeService(id) {
        const incident = await this.incidentRepository.findOne({
            where: { id },
        });
        if (!incident) {
            throw new Error("Incident not found");
        }
        incident.status = "ACKNOWLEDGED";
        return await this.incidentRepository.save(incident);
    }
    // Resolve incident
    async updateResolveService(id) {
        const incident = await this.incidentRepository.findOne({
            where: { id },
        });
        if (!incident) {
            throw new Error("Incident not found");
        }
        incident.status = "RESOLVED";
        return await this.incidentRepository.save(incident);
    }
}
