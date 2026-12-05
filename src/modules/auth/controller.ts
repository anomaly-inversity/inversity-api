import Elysia from "elysia";
import { LoginInput, RegisterInput } from "./schema";
import { docDetail, ok } from "@/util/api";

export function authController() {
  return new Elysia({ prefix: "/auth", tags: ["Authentication"] })
    .post(
      "/register",
      (c) => {
        return ok("Registration sucessfully");
      },
      {
        body: RegisterInput,
        detail: docDetail("Registration"),
      },
    )
    .post(
      "/login",
      (c) => {
        return ok("Login successfully");
      },
      {
        body: LoginInput,
        detail: docDetail("Login"),
      },
    );
}
