import { controller } from "@/util/controller";
import { LoginInput, RegisterInput } from "./schema";
import { doc } from "@/util/doc";
import { api } from "@/util/api";

export function authController() {
  return controller({ prefix: "/auth", tags: ["Authentication"] })
    .model("RegisterInput", RegisterInput)
    .model("LoginInput", LoginInput)
    .post(
      "/register",
      (c) => {
        return api.success("Registration sucessfully");
      },
      {
        body: "RegisterInput",
        detail: doc.detail("Registration"),
      },
    )
    .post(
      "/login",
      (c) => {
        return api.success("Login successfully");
      },
      {
        body: "LoginInput",
        detail: doc.detail("Login"),
      },
    )
    .use(
      controller({ authorized: true }).post(
        "/logout",
        () => {
          return api.success("Logout successfully");
        },
        { detail: doc.detail("Logout") },
      ),
    );
}
