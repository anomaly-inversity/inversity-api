import { LoginInput, RegisterInput } from "./schema";
import { docDetail, ok } from "@/util/api";
import { Controller } from "@/helper/controller";

export function authController() {
  return new Controller({ prefix: "/auth", tags: ["Authentication"] })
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
