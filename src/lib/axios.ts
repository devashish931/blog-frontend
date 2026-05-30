import axios from "axios";
import { ApiError } from "./error";
import { COOKIE_KEYS, ErrorTypes } from "./enums";
import { getValidationErrors, isOnClient } from "./utils";
import { cookieStore } from "./cookieStore";
import { ROUTES } from "./constants";
import { redirect } from "next/navigation";

export const axiosClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosClient.interceptors.request.use(async (config) => {
  let token: string | null | undefined;
  if (isOnClient()) {
    token = cookieStore.getItem(COOKIE_KEYS.AUTH_TOKEN);
  } else {
    const { cookies } = await import("next/headers");
    const serverCookieStore = await cookies();
    token = serverCookieStore.get(COOKIE_KEYS.AUTH_TOKEN)?.value;
  }
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (!error?.response) {
      let currentPath = "/";
      if (isOnClient()) {
        currentPath = window.location.pathname;
      } else {
        const { headers } = await import("next/headers");
        const headersList = await headers();

        const currentUrl =
          headersList.get("x-url") || headersList.get("referer") || "";

        try {
          currentPath = new URL(currentUrl).pathname;
        } catch {
          currentPath = currentUrl;
        }
      }

      const protectedBaseRoutes = ["/my"];
      const isPathProtected = protectedBaseRoutes?.some((r) =>
        currentPath?.startsWith(r),
      );
      if (isPathProtected) {
        if (isOnClient()) {
          window.location.href = ROUTES.home;
        } else {
          console.log("current path", { isPathProtected, currentPath });
          redirect(ROUTES.home);
        }
      }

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
        cookieStore.removeItem(COOKIE_KEYS.AUTH_TOKEN);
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
