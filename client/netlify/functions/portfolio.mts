import type { Config } from "@netlify/functions";
import { db } from "../../db/index.js";
import { portfolio } from "../../db/schema.js";
import { asc } from "drizzle-orm";

export default async () => {
  const rows = await db.select().from(portfolio).orderBy(asc(portfolio.displayOrder));
  return Response.json({ data: rows });
};

export const config: Config = {
  path: "/api/portfolio",
};
