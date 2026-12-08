export interface SuccessResponse<T = any> {
  message: string;
  data?: T;
}

export interface FailResponse {
  message: string;
  errors: string[];
}

export const api = {
  success<T = any>(message: string, data?: T): SuccessResponse<T> {
    return {
      message,
      data,
    };
  },
  fail(message: string, errors: string[] = []): FailResponse {
    return {
      message,
      errors,
    };
  },
};
