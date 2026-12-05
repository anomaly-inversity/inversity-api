import { Controller } from "@/helper/controller";
import { docDetail, ok } from "@/util/api";

export function profileController() {
  return new Controller({
    authorized: true,
    tags: ["Profile"],
    prefix: "/profile",
  }).get(
    "/",
    () => {
      return ok("Profile fetched");
    },
    {
      detail: docDetail("Get Profile"),
    },
  );
}
