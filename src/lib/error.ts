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
