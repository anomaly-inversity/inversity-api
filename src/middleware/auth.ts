import { db, usersTable } from "@/db";
import { auth } from "@/util/auth";
import { password } from "@/util/password";
import Elysia from "elysia";

export function authMiddleware() {
  return new Elysia().macro({
    auth: {
      async resolve({ status, request: { headers } }) {
        let user: typeof usersTable.$inferSelect | null | undefined;

        const session = await auth.api.getSession({
          headers,
        });
        if (!session) return status(401);

        user = await db.query.usersTable.findFirst({
          where: {
            email: session.user.email,
          },
        });

        if (!user) {
          const firstName = session.user.name.split(" ")[0];

          [user] = await db
            .insert(usersTable)
            .values({
              email: session.user.email,
              name: session.user.name,
              password: password.hash(`${firstName.toLowerCase()}1234`),
            })
            .returning();
        }

        return {
          session,
          user: user!,
        };
      },
    },
  });
}
