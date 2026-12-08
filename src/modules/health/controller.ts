import { api } from "@/util/api";
import { controller } from "@/base/controller";
import { doc } from "@/util/doc";

export function healthController() {
  return controller({ prefix: "/health", tags: ["Health"] }).get(
    "/",
    () => {
      return api.success("Application running");
    },
    {
      detail: doc.detail("Check Health"),
    },
  );
}
