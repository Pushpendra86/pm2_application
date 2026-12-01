var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Index, } from "typeorm";
let Event = class Event {
    id;
    eventId;
    service;
    eventType;
    severity;
    message;
    metadata;
    occurredAt;
    createdAt;
};
__decorate([
    PrimaryGeneratedColumn("uuid"),
    __metadata("design:type", String)
], Event.prototype, "id", void 0);
__decorate([
    Column({ type: "varchar", unique: true }),
    __metadata("design:type", String)
], Event.prototype, "eventId", void 0);
__decorate([
    Column({ type: "varchar", length: 100 }),
    __metadata("design:type", String)
], Event.prototype, "service", void 0);
__decorate([
    Column({ type: "varchar", length: 100 }),
    __metadata("design:type", String)
], Event.prototype, "eventType", void 0);
__decorate([
    Column({
        type: "enum",
        enum: ["INFO", "WARNING", "HIGH", "CRITICAL"],
    }),
    __metadata("design:type", String)
], Event.prototype, "severity", void 0);
__decorate([
    Column({ type: "text" }),
    __metadata("design:type", String)
], Event.prototype, "message", void 0);
__decorate([
    Column({ type: "jsonb", default: {} }),
    __metadata("design:type", Object)
], Event.prototype, "metadata", void 0);
__decorate([
    Column({ type: "timestamptz" }),
    __metadata("design:type", Date)
], Event.prototype, "occurredAt", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], Event.prototype, "createdAt", void 0);
Event = __decorate([
    Entity("events"),
    Index(["eventId"], { unique: true }),
    Index(["service", "eventType", "occurredAt"])
], Event);
export { Event };
