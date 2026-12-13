import { Static, t } from "elysia";

export const DocumentsParams = t.Object({
  orderBy: t.MaybeEmpty(
    t.UnionEnum(["name-asc", "name-desc", "uploadedAt-asc", "uploadedAt-desc"]),
  ),
  dateRange: t.MaybeEmpty(t.Array(t.String(), { minItems: 2, maxItems: 2 })),
});

export const DocumentIDParams = t.Object({
  id: t.String(),
});

export const CreateDocumentInput = t.Object({
  title: t.String(),
  filePath: t.String(),
});

export type DocumentsParams = Static<typeof DocumentsParams>;
export type DocumentIDParams = Static<typeof DocumentIDParams>;
export type CreateDocumentInput = Static<typeof CreateDocumentInput>;
