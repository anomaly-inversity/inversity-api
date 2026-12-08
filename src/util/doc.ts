import { DocumentDecoration } from "elysia";

export const doc = {
  detail(title: string): DocumentDecoration {
    return {
      summary: title,
    };
  },
};
