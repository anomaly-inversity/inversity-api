import { auth } from "@/util/auth";
import Elysia from "elysia";

export function authMiddleware() {
  return new Elysia().macro({
    auth: {
      async resolve({ status, request: { headers } }) {
        const session = await auth.api.getSession({
          headers,
        });
        if (!session) return status(401);

        return {
          session,
        };
      },
    },
  });
}
