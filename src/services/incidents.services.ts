
import { DataSource } from "typeorm";
import { Incident } from "../entities/incident.entity.js";
import { addNotification } from "../config/bullmq.js";

export class IncidentsService {

  private incidentRepository;

  constructor(private readonly dataSource: DataSource) {
    this.incidentRepository = this.dataSource.getRepository(Incident);
  }

  // Get all incidents
  async getIncidentDetailsService(): Promise<Incident[]> {
    return await this.incidentRepository.find({
      order: {
        createdAt: "DESC",
      },
    });
  }

  // Get single incident
  async getOneIncidentsService(id: string): Promise<Incident | null> {
    return await this.incidentRepository.findOne({
      where: { id },
    });
  }

  // Acknowledge incident
  async updateAcknowledgeService(id: string): Promise<Incident | null> {

    const incident = await this.incidentRepository.findOne({
      where: { id },
    });

    if (!incident) {
      throw new Error("Incident not found");
    }

    incident.status = "ACKNOWLEDGED";
    incident.acknowledgedAt = new Date();

    return await this.incidentRepository.save(incident);
  }

  // Resolve incident
  async updateResolveService(id: string): Promise<Incident | null> {

    const incident = await this.incidentRepository.findOne({
      where: { id },
    });

    if (!incident) {
      throw new Error("Incident not found");
    }

    incident.status = "RESOLVED";
    incident.resolvedAt = new Date();

    return await this.incidentRepository.save(incident);
  }

  async createIncidentService(data: Partial<Incident>): Promise<Incident> {

    const incident = this.incidentRepository.create(data);

    const savedIncident = await this.incidentRepository.save(incident);

    // Add notification to BullMQ
    const job = await addNotification({
      incidentId: savedIncident.id,
      message: "New incident created",
      severity: savedIncident.severity,
    });

    return savedIncident;
  }
}
