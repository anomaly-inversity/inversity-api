import { controller } from "@/base/controller";
import { UpdateProfileInput } from "./schema";
import { api } from "@/util/api";
import { doc } from "@/util/doc";
import { authMiddleware } from "@/middleware/auth";

export function profileController() {
  return controller({
    authorized: true,
    tags: ["Profile"],
    prefix: "/profile",
  })
    .use(authMiddleware())
    .model("UpdateProfileInput", UpdateProfileInput)
    .get(
      "/",
      ({ session }) => {
        console.log(session);
        return api.success("Profile fetched");
      },
      {
        detail: doc.detail("Get Profile"),
        auth: true,
      },
    )
    .put(
      "/",
      () => {
        return api.success("Profile updated");
      },
      {
        body: "UpdateProfileInput",
        detail: doc.detail("Update Profile"),
      },
    );
}
