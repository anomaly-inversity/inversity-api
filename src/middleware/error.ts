import { api } from "@/util/api";
import Elysia from "elysia";

export function errorMiddleware() {
  return new Elysia().onError(({ error, set }) => {
    if (error instanceof Error) {
      set.status = 400;
      return api.fail(error?.message);
    }

    set.status = 500;
    return api.fail("Internal server error");
  });
}
