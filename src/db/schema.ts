import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";

export const machines = pgTable("machines", {
  id: serial("id").primaryKey(),
  code: text("code").notNull(),
  name: text("name").notNull(),
  type: text("type").notNull(),
  plant: text("plant").notNull(),
  status: text("status").notNull().default("Operativa"),
  risk: integer("risk").notNull().default(10),
  temperature: integer("temperature").notNull().default(62),
  vibration: integer("vibration").notNull().default(3),
  pressure: integer("pressure").notNull().default(120),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const manuals = pgTable("manuals", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  equipment: text("equipment").notNull(),
  category: text("category").notNull().default("General"),
  pages: integer("pages").notNull().default(100),
  size: text("size").notNull().default("4.2 MB"),
  chunks: integer("chunks").notNull().default(320),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const ragQueries = pgTable("rag_queries", {
  id: serial("id").primaryKey(),
  question: text("question").notNull(),
  answer: text("answer").notNull(),
  source: text("source").notNull().default(""),
  page: integer("page").notNull().default(1),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const reports = pgTable("reports", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  type: text("type").notNull(),
  period: text("period").notNull().default("Últimas 72 h"),
  format: text("format").notNull().default("PDF"),
  status: text("status").notNull().default("Generado"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const savedViews = pgTable("saved_views", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull().default(""),
  template: text("template").notNull().default("Panel principal"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull().default(""),
  subject: text("subject").notNull().default("Consulta general"),
  message: text("message").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const quoteRequests = pgTable("quote_requests", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().default(""),
  email: text("email").notNull().default(""),
  products: text("products").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const workOrders = pgTable("work_orders", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  machine: text("machine").notNull(),
  priority: text("priority").notNull().default("Media"),
  status: text("status").notNull().default("Abierta"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
