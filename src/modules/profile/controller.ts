import { docDetail, ok } from "@/util/api";
import { controller } from "@/util/controller";
import { UpdateProfileInput } from "./schema";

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
        return ok("Profile fetched");
      },
      {
        detail: docDetail("Get Profile"),
      },
    )
    .put(
      "/",
      () => {
        return ok("Profile updated");
      },
      {
        body: "UpdateProfileInput",
        detail: docDetail("Update Profile"),
      },
    );
}
