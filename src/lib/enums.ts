export enum LOCAL_STORAGE_KEYS {
  USER_DATA = "userData",
}

export enum COOKIE_KEYS {
  AUTH_TOKEN = "authToken",
  REFRESH_TOKEN = "refreshToken",
}

export enum ErrorTypes {
  ValidationError = "VALIDATION_ERROR",
  AuthenticationError = "AUTHENTICATION_ERROR",
  InternalServerError = "INTERNAL_SERVER_ERROR",
  NetworkError = "NETWORK_ERROR",
}

export enum Variants {
  PUBLIC = "public",
  PRIVATE = "private",
  ADMIN = "admin",
}

export enum USER_ROLES {
  USER = "user",
  ADMIN = "admin",
}
