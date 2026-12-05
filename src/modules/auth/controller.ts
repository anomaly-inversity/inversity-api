import { controller } from "@/util/controller";
import { LoginInput, RegisterInput } from "./schema";
import { docDetail, ok } from "@/util/api";

export function authController() {
  return controller({ prefix: "/auth", tags: ["Authentication"] })
    .model("RegisterInput", RegisterInput)
    .model("LoginInput", LoginInput)
    .post(
      "/register",
      (c) => {
        return ok("Registration sucessfully");
      },
      {
        body: "RegisterInput",
        detail: docDetail("Registration"),
      },
    )
    .post(
      "/login",
      (c) => {
        return ok("Login successfully");
      },
      {
        body: "LoginInput",
        detail: docDetail("Login"),
      },
    )
    .use(
      controller({ authorized: true }).post(
        "/logout",
        () => {
          return ok("Logout successfully");
        },
        { detail: docDetail("Logout") },
      ),
    );
}
