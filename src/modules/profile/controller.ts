import { controller } from "@/base/controller";
import { UpdateProfileInput } from "./schema";
import { api } from "@/util/api";
import { doc } from "@/util/doc";
import { authMiddleware } from "@/middleware/auth";
import { mapUser } from "./util";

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
      ({ user, set }) => {
        if (!user) {
          set.status = 401;
          return api.fail("Unauthorized");
        }

        return api.success("Profile fetched", { profile: mapUser(user) });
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
