import { DocumentDecoration } from "elysia";

export interface ApiResponse<T = any> {
  message: string;
  data?: T;
}

export function ok<T = any>(message: string, data?: T): ApiResponse<T> {
  return {
    message,
    data,
  };
}

export function docDetail(title: string): DocumentDecoration {
  return {
    summary: title,
  };
}
