import {
  doublePrecision,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const timestampsColumn = {
  createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp({ withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
};

export const documentStatusEnum = pgEnum("documentStatusEnum", [
  "pending",
  "inProgress",
  "failed",
  "success",
]);

export const jobStatusEnum = pgEnum("jobStatusEnum", [
  "pending",
  "inProgress",
  "failed",
  "success",
]);

export const usersTable = pgTable("users", {
  id: uuid().primaryKey().notNull().defaultRandom(),
  email: varchar().notNull().unique(),
  name: varchar().notNull(),
  password: text().notNull(),
  ...timestampsColumn,
});

export const documentsTable = pgTable("documents", {
  id: uuid().primaryKey().notNull().defaultRandom(),
  userId: uuid()
    .notNull()
    .references(() => usersTable.id, { onDelete: "cascade" }),
  title: varchar().notNull(),
  filePath: varchar().notNull(),
  fileSize: doublePrecision(),
  thumbnailPath: varchar(),
  aiSummary: text(),
  aiScore: doublePrecision(),
  status: documentStatusEnum().notNull().default("pending"),
  ...timestampsColumn,
});

export const documentReviewsTable = pgTable("documentReviews", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  documentId: uuid()
    .notNull()
    .references(() => documentsTable.id, { onDelete: "cascade" }),
  sentence: text().notNull(),
  aiScore: doublePrecision().notNull().default(0),
  page: integer().notNull().default(1),
  paragraph: integer().notNull().default(1),
});

export const jobsTable = pgTable("jobs", {
  id: uuid().primaryKey().notNull().defaultRandom(),
  progress: doublePrecision().notNull().default(0),
  event: varchar().notNull(),
  relatedEntity: varchar().notNull(),
  relatedId: varchar().notNull(),
  status: jobStatusEnum().notNull().default("pending"),
  events: jsonb(),
  ...timestampsColumn,
});
