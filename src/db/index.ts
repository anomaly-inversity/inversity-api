import { config } from "@/core/config";
import { drizzle } from "drizzle-orm/node-postgres";
import { relations } from "./relation";

export * from "./schema";

export const db = drizzle(config.db.url, { relations });
