import { t, Static } from "elysia";

export const RegisterInput = t.Object({
  email: t.String(),
  name: t.String(),
  password: t.String(),
  passwordConfirmation: t.String(),
});

export const LoginInput = t.Object({
  email: t.String(),
  password: t.String(),
});

export type LoginInput = Static<typeof LoginInput>;
export type RegisterInput = Static<typeof RegisterInput>;
