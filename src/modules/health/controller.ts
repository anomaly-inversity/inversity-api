import { docDetail, ok } from "@/util/api";
import Elysia from "elysia";

export function healthController() {
  return new Elysia({ prefix: "/health" }).get(
    "/",
    () => {
      return ok("Hello world");
    },
    {
      detail: docDetail("Hello World"),
    },
  );
}
