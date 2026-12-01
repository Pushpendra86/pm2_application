
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from "typeorm";

@Entity("rules")
@Index(["service", "eventType", "isEnabled"])
export class Rule {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", length: 100 })
  service!: string;

  @Column({ type: "varchar", length: 100 })
  eventType!: string;

  @Column({ type: "int" })
  thresholdCount!: number;

  @Column({ type: "int" })
  timeWindowSeconds!: number;

  @Column({
    type: "enum",
    enum: ["WARNING", "HIGH", "CRITICAL"],
  })
  incidentSeverity!: "WARNING" | "HIGH" | "CRITICAL";

  @Column({ type: "boolean", default: true })
  isEnabled!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
