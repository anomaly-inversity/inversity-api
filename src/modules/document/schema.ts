import { Static, t } from "elysia";

export const DocumentIDParams = t.Object({
  id: t.String(),
});

export const CreateDocumentInput = t.Object({
  title: t.String(),
  filePath: t.String(),
});

export type DocumentIDParams = Static<typeof DocumentIDParams>;
export type CreateDocumentInput = Static<typeof CreateDocumentInput>;
