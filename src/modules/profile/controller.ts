import { controller } from "@/util/controller";
import { UpdateProfileInput } from "./schema";
import { api } from "@/util/api";
import { doc } from "@/util/doc";

export function profileController() {
  return controller({
    authorized: true,
    tags: ["Profile"],
    prefix: "/profile",
  })
    .model("UpdateProfileInput", UpdateProfileInput)
    .get(
      "/",
      () => {
        return api.success("Profile fetched");
      },
      {
        detail: doc.detail("Get Profile"),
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
