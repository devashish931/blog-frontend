import axios from "axios";
import { ApiError } from "./error";
import { COOKIE_KEYS, ErrorTypes } from "./enums";
import { getValidationErrors, isOnClient } from "./utils";
import { cookieStore } from "./cookieStore";
import { ROUTES } from "./constants";

export const axiosClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use(async (config) => {
  let token: string | null | undefined;
  if (isOnClient()) {
    token = cookieStore.getItem(COOKIE_KEYS.Auth_TOKEN);
  } else {
    const { cookies } = await import("next/headers");
    const serverCookieStore = await cookies();
    token = serverCookieStore.get(COOKIE_KEYS.Auth_TOKEN)?.value;
  }
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error?.response) {
      throw new ApiError(
        "network error, Check your connection",
        ErrorTypes.NetworkError,
        0,
      );
    }
    const { status, data: responseData } = error?.response;
    const { data, message } = responseData;

    if (data?.code === ErrorTypes.ValidationError) {
      const validationMessage =
        getValidationErrors(data?.errors) || message || "Validation Failed";
      throw new ApiError(validationMessage, ErrorTypes.ValidationError, status);
    }

    if (status === 401 || data?.code === ErrorTypes.AuthenticationError) {
      const token = error?.config?.headers?.Authorization;

      if (token) {
        cookieStore.removeItem(COOKIE_KEYS.Auth_TOKEN);
        if (isOnClient()) window.location.href = ROUTES.auth.login;
      }
      throw new ApiError(
        message || "Session Expired, please login again",
        ErrorTypes.AuthenticationError,
        status,
      );
    }

    throw new ApiError(
      message || "Server error, please try again!",
      data?.code || ErrorTypes.InternalServerError,
      status || 500,
    );
  },
);
