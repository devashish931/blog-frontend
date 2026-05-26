import { LOCAL_STORAGE_KEYS } from "./enums";
import { isOnClient } from "./utils";

function setItem(
  key: LOCAL_STORAGE_KEYS,
  value: string | number | Record<string, unknown> | boolean,
) {
  try {
    if (!isOnClient()) return;
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error("Error occurred while setting item in local storage:", error);
  }
}

function getItem(key: LOCAL_STORAGE_KEYS) {
  try {
    if (!isOnClient()) return;
    return JSON.parse(localStorage.getItem(key) || "null");
  } catch (error) {
    console.error(
      "Error occurred while getting item from local storage:",
      error,
    );
    return null;
  }
}

function removeItem(key: LOCAL_STORAGE_KEYS) {
  try {
    if (!isOnClient()) return;
    localStorage.removeItem(key);
  } catch (error) {
    console.error(
      "Error occurred while removing item from local storage:",
      error,
    );
  }
}

export const localStore = {
  setItem,
  getItem,
  removeItem,
} as const;
