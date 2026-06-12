const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api/v1/";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000/";

export const AppConfigs = {
  API_URL,
  APP_URL,
};
