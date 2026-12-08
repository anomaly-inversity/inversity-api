import { api } from "@/util/api";
import { controller } from "@/util/controller";
import { doc } from "@/util/doc";

export function healthController() {
  return controller({ prefix: "/health" }).get(
    "/",
    () => {
      return api.success("Hello world");
    },
    {
      detail: doc.detail("Hello World"),
    },
  );
}
