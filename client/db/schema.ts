import { pgTable, serial, text, integer } from "drizzle-orm/pg-core";

export const services = pgTable("services", {
  id: serial().primaryKey(),
  title: text().notNull(),
  description: text().notNull().default(""),
  icon: text().notNull().default("design_services"),
  imageUrl: text("image_url"),
  displayOrder: integer("display_order").notNull().default(0),
});

export const categories = pgTable("categories", {
  id: serial().primaryKey(),
  slug: text().notNull().unique(),
  name: text().notNull(),
  displayOrder: integer("display_order").notNull().default(0),
});

export const portfolio = pgTable("portfolio", {
  id: serial().primaryKey(),
  title: text().notNull(),
  imageUrl: text("image_url").notNull(),
  category: text().notNull(),
  label: text().notNull().default(""),
  displayOrder: integer("display_order").notNull().default(0),
});
