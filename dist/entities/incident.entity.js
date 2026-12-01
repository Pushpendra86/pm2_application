var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, JoinTable, JoinColumn, CreateDateColumn, UpdateDateColumn, Index, } from "typeorm";
import { Rule } from "./rule.entity.js";
import { Event } from "./event.entity.js";
let Incident = class Incident {
    id;
    incidentId;
    ruleId;
    rule;
    service;
    severity;
    status;
    events;
    acknowledgedAt;
    resolvedAt;
    createdAt;
    updatedAt;
};
__decorate([
    PrimaryGeneratedColumn("uuid"),
    __metadata("design:type", String)
], Incident.prototype, "id", void 0);
__decorate([
    Column({ type: "varchar", unique: true }),
    __metadata("design:type", String)
], Incident.prototype, "incidentId", void 0);
__decorate([
    Column({ type: "uuid" }),
    __metadata("design:type", String)
], Incident.prototype, "ruleId", void 0);
__decorate([
    ManyToOne(() => Rule, { onDelete: "RESTRICT" }),
    JoinColumn({ name: "ruleId" }),
    __metadata("design:type", Rule)
], Incident.prototype, "rule", void 0);
__decorate([
    Column({ type: "varchar", length: 100 }),
    __metadata("design:type", String)
], Incident.prototype, "service", void 0);
__decorate([
    Column({
        type: "enum",
        enum: ["WARNING", "HIGH", "CRITICAL"],
    }),
    __metadata("design:type", String)
], Incident.prototype, "severity", void 0);
__decorate([
    Column({
        type: "enum",
        enum: ["OPEN", "ACKNOWLEDGED", "RESOLVED"],
        default: "OPEN",
    }),
    __metadata("design:type", String)
], Incident.prototype, "status", void 0);
__decorate([
    ManyToMany(() => Event),
    JoinTable({
        name: "incident_events",
        joinColumn: { name: "incidentId", referencedColumnName: "id" },
        inverseJoinColumn: { name: "eventId", referencedColumnName: "id" },
    }),
    __metadata("design:type", Array)
], Incident.prototype, "events", void 0);
__decorate([
    Column({ type: "timestamptz", nullable: true }),
    __metadata("design:type", Object)
], Incident.prototype, "acknowledgedAt", void 0);
__decorate([
    Column({ type: "timestamptz", nullable: true }),
    __metadata("design:type", Object)
], Incident.prototype, "resolvedAt", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], Incident.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Date)
], Incident.prototype, "updatedAt", void 0);
Incident = __decorate([
    Entity("incidents"),
    Index(["ruleId", "service", "status"])
], Incident);
export { Incident };
