import Elysia from "elysia";

export function healthController() {
  return new Elysia({ prefix: "/health" }).get(
    "/",
    () => {
      return {
        message: "Helo world",
      };
    },
    {
      detail: {
        summary: "Check Health",
      },
    },
  );
}
