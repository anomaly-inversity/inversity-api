import { Static, t } from "elysia";

export const DocumentsParams = t.Object({
  orderBy: t.Optional(
    t.MaybeEmpty(
      t.UnionEnum([
        "name-asc",
        "name-desc",
        "uploadedAt-asc",
        "uploadedAt-desc",
      ]),
    ),
  ),
  dateRange: t.Optional(t.MaybeEmpty(t.String())),
});

export const DocumentIDParams = t.Object({
  id: t.String(),
});

export const CreateDocumentInput = t.Object({
  title: t.String(),
  filePath: t.String(),
});

export const UpdateDocumentInput = t.Object({
  title: t.String(),
});

export type DocumentsParams = Static<typeof DocumentsParams>;
export type DocumentIDParams = Static<typeof DocumentIDParams>;
export type CreateDocumentInput = Static<typeof CreateDocumentInput>;
export type UpdateDocumentInput = Static<typeof UpdateDocumentInput>;
