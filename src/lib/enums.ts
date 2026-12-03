export enum LOCAL_STORAGE_KEYS {
  USER_DATA = "userData",
}

export enum COOKIE_KEYS {
  ACCESS_TOKEN = "ACCESS_TOKEN",
  REFRESH_TOKEN = "REFRESH_TOKEN",
}

export enum ErrorTypes {
  ValidationError = "VALIDATION_ERROR",
  AuthenticationError = "AUTHENTICATION_ERROR",
  ConflictError = "CONFLICT_ERROR",
  InternalServerError = "INTERNAL_SERVER_ERROR",
  NetworkError = "NETWORK_ERROR",
}

export enum Variants {
  PUBLIC = "public",
  PRIVATE = "private",
  ADMIN = "admin",
}

export enum USER_ROLES {
  GUEST = "GUEST",
  USER = "user",
  ADMIN = "admin",
}
