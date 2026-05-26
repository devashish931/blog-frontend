import { COOKIE_KEYS } from "./enums";
import { isOnClient } from "./utils";

function setItem(
  key: COOKIE_KEYS,
  value: string | number | boolean,
  hours: number = 1,
) {
  try {
    if (!isOnClient()) return;
    const expires = new Date(Date.now() + hours * 60 * 60 * 1000).toUTCString();
    document.cookie = `${key}=${value}; expires=${expires}; path=/`;
  } catch (error) {
    console.error("Error occurred while setting item in cookie store:", error);
  }
}

function getItem(key: COOKIE_KEYS) {
  try {
    if (!isOnClient()) return;
    const cookieString = document.cookie;
    const allCookies = cookieString.split(";").map((cookie) => cookie.trim());
    const cookie = allCookies.find((cookie) => cookie.startsWith(`${key}=`));
    return cookie ? cookie.split("=")[1] : null;
  } catch (error) {
    console.error(
      "Error occurred while getting item from cookie store:",
      error,
    );
    return null;
  }
}

function removeItem(key: COOKIE_KEYS) {
  try {
    if (!isOnClient()) return;
    document.cookie = `${key}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
  } catch (error) {
    console.error(
      "Error occurred while removing item from cookie store",
      error,
    );
  }
}

export const cookieStore = {
  setItem,
  getItem,
  removeItem,
} as const;
