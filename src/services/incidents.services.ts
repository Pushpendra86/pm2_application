
import { DataSource } from "typeorm";
import { Incident } from "../entities/incident.entity.js";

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

    return await this.incidentRepository.save(incident);
  }

}
