import { t, Static } from "elysia";

export const RegisterInput = t.Object({
  email: t.String(),
  name: t.String(),
  password: t.String(),
  passwordConfirmation: t.String(),
});

export type RegisterInput = Static<typeof RegisterInput>;
