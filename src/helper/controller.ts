import Elysia, { ElysiaConfig, t } from "elysia";

export interface ControllerProps {
  authorized?: boolean;
}

export class Controller<
  const BasePath extends string = "",
> extends Elysia<BasePath> {
  constructor({
    authorized,
    ...props
  }: ElysiaConfig<BasePath> & ControllerProps) {
    super({
      ...props,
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
    });
  }
}
