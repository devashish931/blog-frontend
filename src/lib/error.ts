import { ErrorTypes } from "./enums";

export class ApiError extends Error {
  constructor(
    message: string,
    public code: ErrorTypes,
    public status: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

export interface ApiErrorResponse {
  success?: boolean;
  data?: {
    code?: string;
    errors?: any[];
    isTokenExpired?: boolean;
  };
  message?: string;
}
