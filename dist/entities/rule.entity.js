var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index, } from "typeorm";
let Rule = class Rule {
    id;
    service;
    eventType;
    thresholdCount;
    timeWindowSeconds;
    incidentSeverity;
    isEnabled;
    createdAt;
    updatedAt;
};
__decorate([
    PrimaryGeneratedColumn("uuid"),
    __metadata("design:type", String)
], Rule.prototype, "id", void 0);
__decorate([
    Column({ type: "varchar", length: 100 }),
    __metadata("design:type", String)
], Rule.prototype, "service", void 0);
__decorate([
    Column({ type: "varchar", length: 100 }),
    __metadata("design:type", String)
], Rule.prototype, "eventType", void 0);
__decorate([
    Column({ type: "int" }),
    __metadata("design:type", Number)
], Rule.prototype, "thresholdCount", void 0);
__decorate([
    Column({ type: "int" }),
    __metadata("design:type", Number)
], Rule.prototype, "timeWindowSeconds", void 0);
__decorate([
    Column({
        type: "enum",
        enum: ["WARNING", "HIGH", "CRITICAL"],
    }),
    __metadata("design:type", String)
], Rule.prototype, "incidentSeverity", void 0);
__decorate([
    Column({ type: "boolean", default: true }),
    __metadata("design:type", Boolean)
], Rule.prototype, "isEnabled", void 0);
__decorate([
    CreateDateColumn(),
    __metadata("design:type", Date)
], Rule.prototype, "createdAt", void 0);
__decorate([
    UpdateDateColumn(),
    __metadata("design:type", Date)
], Rule.prototype, "updatedAt", void 0);
Rule = __decorate([
    Entity("rules"),
    Index(["service", "eventType", "isEnabled"])
], Rule);
export { Rule };
