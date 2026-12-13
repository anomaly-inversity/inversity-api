import { Static, t } from "elysia";

export type StorageInputAction = "get" | "put" | "delete";

export const StorageInput = t.Object({
  action: t.Enum({
    get: "get",
    put: "put",
    delete: "delete",
  }),
  key: t.String(),
  contentType: t.Optional(t.MaybeEmpty(t.String())),
});

export type StorageInput = Static<typeof StorageInput>;
