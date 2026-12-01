
import { DataSource, MoreThanOrEqual, Repository } from "typeorm";
import { Event } from "../entities/event.entity.js";
import { Rule } from "../entities/rule.entity.js";
import { Incident } from "../entities/incident.entity.js";
import { IncidentsService } from "./incidents.services.js";
import { randomUUID } from "crypto";


export class EventService {
  private eventRepository: Repository<Event>;
  private ruleRepository: Repository<Rule>;
  private incidentRepository: Repository<Incident>;
  private incidentsService: IncidentsService;

  constructor(private readonly dataSource: DataSource) {
    this.eventRepository = dataSource.getRepository(Event);
    this.ruleRepository = dataSource.getRepository(Rule);
    this.incidentRepository = dataSource.getRepository(Incident);
    this.incidentsService = new IncidentsService(dataSource);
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

    const savedEvent = await this.eventRepository.save(event);

    await this.evaluateRules(savedEvent);

    return savedEvent;
  }

  async evaluateRules(event: Event): Promise<void> {

    // Find active rules for this event
    const rules = await this.ruleRepository.find({
      where: {
        service: event.service,
        eventType: event.eventType,
        isEnabled: true,
      },
    });

    for (const rule of rules) {

      // Calculate time window
      const cutoff = new Date(
        event.occurredAt.getTime() -
        rule.timeWindowSeconds * 1000
      );

      // Count matching events
      const matchingEvents = await this.eventRepository.find({
        where: {
          service: rule.service,
          eventType: rule.eventType,
          occurredAt: MoreThanOrEqual(cutoff),
        },
      });

      // Check threshold
      if (matchingEvents.length < rule.thresholdCount) {
        continue;
      }

      // Check existing open incident
      const existingIncident = await this.incidentRepository.findOne({
        where: {
          ruleId: rule.id,
          service: event.service,
          status: "OPEN",
        },
      });

      if (existingIncident) {
        continue;
      }

      // Create incident
      await this.incidentsService.createIncidentService({
        incidentId: `INC-${randomUUID()}`,
        ruleId: rule.id,
        service: event.service,
        severity: rule.incidentSeverity,
        status: "OPEN",
        events: matchingEvents,
      });

      console.log("Incident created successfully");
    }
  }

}
