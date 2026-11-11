import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const leads = sqliteTable("leads", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  reference: text("reference").notNull().unique(),
  coupleName: text("couple_name").notNull(),
  whatsapp: text("whatsapp").notNull(),
  email: text("email"),
  groupSize: text("group_size").notNull().default("1"),
  motivation: text("motivation").notNull().default("reconnection"),
  consent: integer("consent", { mode: "boolean" }).notNull().default(true),
  status: text("status").notNull().default("new"),
  createdAt: text("created_at").notNull().default(sql`CURRENT_TIMESTAMP`),
});
