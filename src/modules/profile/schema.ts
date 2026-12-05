import { Static, t } from "elysia";

export const UpdateProfileInput = t.Object({
  name: t.String(),
  password: t.String(),
  passwordConfirmation: t.String(),
});

export type UpdateProfileInput = Static<typeof UpdateProfileInput>;
