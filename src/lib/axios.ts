import axios, { InternalAxiosRequestConfig } from "axios";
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
    const { cookies, headers } = await import("next/headers");
    const headersList = await headers();
    const refreshedToken = headersList.get("x-refreshed-access-token");
    if (refreshedToken) {
      token = refreshedToken;
    } else {
      const serverCookieStore = await cookies();
      token = serverCookieStore.get(COOKIE_KEYS.AUTH_TOKEN)?.value;
    }
  }
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Shared promise so concurrent 401s don't trigger multiple refresh calls
let refreshPromise: Promise<{
  accessToken: string;
  refreshToken: string;
} | null> | null = null;

async function clientRefreshTokens(
  refreshToken: string,
): Promise<{ accessToken: string; refreshToken: string } | null> {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}auth/refresh-token`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken }),
      },
    );
    if (!res.ok) return null;
    const { data } = await res.json();
    return data;
  } catch {
    return null;
  }
}

axiosClient.interceptors.response.use(
  (response) => response,
  async (error) => {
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
      const originalRequest: InternalAxiosRequestConfig & {
        _retry?: boolean;
      } = error?.config;
      const hadToken = !!originalRequest?.headers?.Authorization;

      if (isOnClient() && hadToken && !originalRequest._retry) {
        const currentRefreshToken = cookieStore.getItem(
          COOKIE_KEYS.REFRESH_TOKEN,
        );

        if (currentRefreshToken) {
          originalRequest._retry = true;

          if (!refreshPromise) {
            refreshPromise = clientRefreshTokens(currentRefreshToken).finally(
              () => {
                refreshPromise = null;
              },
            );
          }

          const newTokens = await refreshPromise;

          if (newTokens) {
            cookieStore.setItem(COOKIE_KEYS.AUTH_TOKEN, newTokens.accessToken);
            cookieStore.setItem(
              COOKIE_KEYS.REFRESH_TOKEN,
              newTokens.refreshToken,
              30 * 24,
            );

            const { useAuth } = await import("@/store/auth.store");
            useAuth
              .getState()
              .setToken(newTokens.accessToken, newTokens.refreshToken);

            originalRequest.headers.Authorization = `Bearer ${newTokens.accessToken}`;
            return axiosClient(originalRequest);
          }
        }
      }

      // Redirect to login for: no refresh token, failed refresh, double-401 (_retry=true), server-side 401
      if (hadToken) {
        if (isOnClient()) {
          window.location.href = ROUTES.auth.login;
        } else {
          redirect(ROUTES.auth.login);
        }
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
