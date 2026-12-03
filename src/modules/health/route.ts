import Elysia from "elysia";

export function createHealthRoute() {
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
