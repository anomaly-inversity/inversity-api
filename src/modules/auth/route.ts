import Elysia from "elysia";
import { RegisterInput } from "./schema";

export function createAuthRoute() {
  return new Elysia({ prefix: "/auth", tags: ["Authentication"] }).post(
    "/register",
    (c) => {
      return {
        message: "Registration successfully",
      };
    },
    {
      body: RegisterInput,
      detail: {
        summary: "Register",
      },
    },
  );
}
