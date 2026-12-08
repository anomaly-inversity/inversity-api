export interface SuccessResponse<T = any> {
  message: string;
  data?: T;
}

export interface FailResponse {
  errors: string[];
}

export const api = {
  success<T = any>(message: string, data?: T): SuccessResponse<T> {
    return {
      message,
      data,
    };
  },
  fail(errors: string[]): FailResponse {
    return {
      errors,
    };
  },
};
