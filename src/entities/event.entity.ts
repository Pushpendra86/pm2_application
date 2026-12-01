
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from "typeorm";

@Entity("events")
@Index(["eventId"], { unique: true })
@Index(["service", "eventType", "occurredAt"])
export class Event {
  @PrimaryGeneratedColumn("uuid")
  id!: string;

  @Column({ type: "varchar", unique: true })
  eventId!: string;

  @Column({ type: "varchar", length: 100 })
  service!: string;

  @Column({ type: "varchar", length: 100 })
  eventType!: string;

  @Column({
    type: "enum",
    enum: ["INFO", "WARNING", "HIGH", "CRITICAL"],
  })
  severity!: "INFO" | "WARNING" | "HIGH" | "CRITICAL";

  @Column({ type: "text" })
  message!: string;

  @Column({ type: "jsonb", default: {} })
  metadata!: Record<string, unknown> | null;

  @Column({ type: "timestamptz" })
  occurredAt!: Date;

  @CreateDateColumn()
  createdAt!: Date;
}
