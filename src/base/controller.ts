import { db, usersTable } from "@/db";
import Elysia, { ElysiaConfig } from "elysia";

interface ControllerProps {
  authorized?: boolean;
}

export function controller<const T extends string>({
  authorized,
  ...props
}: ControllerProps & ElysiaConfig<T> = {}) {
  return new Elysia({
    detail: {
      security: authorized
        ? [
            {
              "Bearer Auth": [],
            },
          ]
        : undefined,
      ...props.detail,
    },
    ...props,
  }).derive(async (c) => {
    var user: typeof usersTable.$inferSelect | undefined;

    if (authorized) {
      // const authorization = c.set.headers.authorization;
      // if (!authorization) {
      //   throw new Error("Access token needed");
      // }
      //
      // const token = authorization.replace("Bearer ", "");
      // if (!token) {
      //   throw new Error("Access token not found");
      // } else {
      //   user = await db.query.usersTable.findFirst({
      //     where: { id: "123e4567-e89b-12d3-a456-426614174000" },
      //   });
      // }
    }

    return {
      user,
    };
  });
}
