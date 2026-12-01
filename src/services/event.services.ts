
import { DataSource, Repository } from "typeorm";
import { Event } from "../entities/event.entity.js";

export class EventService {
  private eventRepository: Repository<Event>;

  constructor(private readonly dataSource: DataSource) {
    this.eventRepository = this.dataSource.getRepository(Event);
  }

  async createEventService(
    eventId: string,
    service: string,
    eventType: string,
    severity: "CRITICAL" | "HIGH" | "INFO" | "WARNING",
    message: string,
    metadata: Record<string, unknown> | null,
    occurredAt: Date
  ): Promise<Event> {

    const event = this.eventRepository.create({
      eventId,
      service,
      eventType,
      severity,
      message,
      metadata,
      occurredAt,
    });

    return this.eventRepository.save(event);
  }
}
