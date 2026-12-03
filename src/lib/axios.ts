import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

import { ApiError, ApiErrorResponse } from "./error";
import { ErrorTypes } from "./enums";
import { getValidationErrors, isOnClient } from "./utils";
import { ROUTES } from "./constants";
import { AppConfigs } from "@/configs/env";

interface RetryConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

export const axiosClient = axios.create({
  baseURL: AppConfigs.API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Forward incoming cookies when making requests from Next.js server.
axiosClient.interceptors.request.use(async (config) => {
  if (!isOnClient()) {
    const { cookies } = await import("next/headers");
    const cookieStore = await cookies();

    const cookieHeader = cookieStore
      .getAll()
      .map(({ name, value }) => `${name}=${value}`)
      .join("; ");

    if (cookieHeader) {
      config.headers.Cookie = cookieHeader;
    }
  }

  return config;
});

// Prevent multiple simultaneous refresh requests.
let refreshPromise: Promise<boolean> | null = null;

const refreshAccessToken = async (): Promise<boolean> => {
  if (!refreshPromise) {
    refreshPromise = axiosClient
      .post("/auth/refresh-token")
      .then(() => true)
      .catch(() => false)
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
};

axiosClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiErrorResponse>) => {
    // Handle network errors.
    if (!error.response) {
      if (error.code === "ERR_CANCELED") {
        throw error;
      }

      throw new ApiError(
        "Network error. Please check your connection.",
        ErrorTypes.NetworkError,
        0,
      );
    }

    const originalRequest = error.config as RetryConfig | undefined;

    if (!originalRequest) {
      throw error;
    }

    const { status, data: responseData } = error.response;
    const { data, message } = responseData ?? {};

    const requestUrl = originalRequest.url ?? "";

    // Handle validation errors.
    if (data?.code === ErrorTypes.ValidationError) {
      const validationMessage =
        getValidationErrors(data.errors ?? []) ||
        message ||
        "Validation failed.";

      throw new ApiError(validationMessage, ErrorTypes.ValidationError, status);
    }

    // Only attempt refresh for expired access tokens.
    if (
      status !== 401 ||
      originalRequest._retry ||
      requestUrl.includes("/auth/refresh-token") ||
      !isOnClient()
    ) {
      throw new ApiError(
        message || error.message,
        (data?.code as ErrorTypes) || ErrorTypes.InternalServerError,
        status,
      );
    }

    originalRequest._retry = true;

    const refreshed = await refreshAccessToken();

    if (refreshed) {
      return axiosClient(originalRequest);
    }

    // Refresh failed. Redirect to login.
    if (!isOnClient() && window.location.pathname !== ROUTES.auth.login) {
      window.location.href = ROUTES.auth.login;
    }

    throw error;
  },
);
