import { defineRelations } from "drizzle-orm";
import * as schema from "./schema";

export const relations = defineRelations(schema, (r) => ({
  usersTable: {
    documents: r.many.documentsTable({
      from: r.usersTable.id,
      to: r.documentsTable.userId,
    }),
  },
  documentsTable: {
    user: r.one.usersTable({
      from: r.documentsTable.userId,
      to: r.usersTable.id,
    }),
    reviews: r.many.documentReviewsTable({
      from: r.documentsTable.id,
      to: r.documentReviewsTable.documentId,
    }),
  },
}));
