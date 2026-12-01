import { DataSource } from "typeorm";
import { Rule } from "../entities/rule.entity.js";
import { Incident } from "../entities/incident.entity.js";
import { Event } from "../entities/event.entity.js";

export const AppDataSource = new DataSource({
  type: "postgres",

  host: process.env.DB_HOST || "localhost",
  port: Number(process.env.DB_PORT) || 5432,

  username: process.env.DB_USER || "postgres",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "my_database",

  entities: [Rule, Incident, Event],

  synchronize: false,
  logging: true
})