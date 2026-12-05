import { docDetail, ok } from "@/util/api";
import { controller } from "@/util/controller";

export function healthController() {
  return controller({ prefix: "/health" }).get(
    "/",
    () => {
      return ok("Hello world");
    },
    {
      detail: docDetail("Hello World"),
    },
  );
}
