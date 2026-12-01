import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  ManyToMany,
  JoinTable,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from "typeorm";


import { Rule } from "./rule.entity.js";
import { Event } from "./event.entity.js";

export type IncidentStatus =
  | "OPEN"
  | "ACKNOWLEDGED"
  | "RESOLVED";

@Entity("incidents")
@Index(["ruleId", "service", "status"])
export class Incident {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", unique: true })
  incidentId!: string;

  @Column({ type: "uuid" })
  ruleId!: string;

  @ManyToOne(() => Rule, { onDelete: "RESTRICT" })
  @JoinColumn({ name: "ruleId" })
  rule!: Rule;

  @Column({ type: "varchar", length: 100 })
  service!: string;

  @Column({
    type: "enum",
    enum: ["WARNING", "HIGH", "CRITICAL"],
  })
  severity!: "WARNING" | "HIGH" | "CRITICAL";

  @Column({
    type: "enum",
    enum: ["OPEN", "ACKNOWLEDGED", "RESOLVED"],
    default: "OPEN",
  })
  status!: IncidentStatus;

  @ManyToMany(() => Event)
  @JoinTable({
    name: "incident_events",
    joinColumn: { name: "incidentId", referencedColumnName: "id" },
    inverseJoinColumn: { name: "eventId", referencedColumnName: "id" },
  })
  events!: Event[];

  @Column({ type: "timestamptz", nullable: true })
  acknowledgedAt!: Date | null;

  @Column({ type: "timestamptz", nullable: true })
  resolvedAt!: Date | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
