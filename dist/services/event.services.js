import { Event } from "../entities/event.entity.js";
export class EventService {
    dataSource;
    eventRepository;
    constructor(dataSource) {
        this.dataSource = dataSource;
        this.eventRepository = this.dataSource.getRepository(Event);
    }
    async createEventService(eventId, service, eventType, severity, message, metadata, occurredAt) {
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
