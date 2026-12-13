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
  });
}
