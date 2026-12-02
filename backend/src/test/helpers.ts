import { createApp } from "../app.js";
import { createDatabase, runMigrations } from "../db/index.js";

export const validBody = {
  sex: "male",
  weightKg: 80,
  heightCm: 180,
  age: 30,
  activityLevel: "moderate",
} as const;

export const validProfile = {
  sex: "female",
  birthDate: "2000-01-01",
  heightCm: 165,
  activityLevel: "light",
} as const;

type Credentials = { email: string; password: string };

/** Thin client over a fresh app with an empty in-memory database. */
export function createTestApi() {
  const db = createDatabase(":memory:");
  runMigrations(db);
  const app = createApp({ db, jwtSecret: "test-secret" });

  const send = (method: string, path: string, token?: string, body?: unknown) =>
    app.request(path, {
      method,
      headers: {
        ...(body !== undefined && { "Content-Type": "application/json" }),
        ...(token && { Authorization: `Bearer ${token}` }),
      },
      body: body === undefined ? undefined : JSON.stringify(body),
    });

  const register = (credentials: Credentials) =>
    send("POST", "/api/auth/register", undefined, credentials);

  return {
    register,
    login: (credentials: Credentials) =>
      send("POST", "/api/auth/login", undefined, credentials),

    async signUp(email = "user@example.com"): Promise<string> {
      const response = await register({ email, password: "password123" });
      return (await response.json()).token;
    },

    requestWithoutToken: (path: string) => send("GET", path),

    getProfile: (token: string) => send("GET", "/api/users/me", token),
    updateProfile: (token: string, profile: object) =>
      send("PUT", "/api/users/me", token, profile),

    createMeasurement: (token: string, body: object = validBody) =>
      send("POST", "/api/measurements", token, body),
    listMeasurements: (token: string) =>
      send("GET", "/api/measurements", token),
    getMeasurement: (token: string, id: string) =>
      send("GET", `/api/measurements/${id}`, token),
    deleteMeasurement: (token: string, id: string) =>
      send("DELETE", `/api/measurements/${id}`, token),

    async saveMeasurement(token: string): Promise<string> {
      const response = await send(
        "POST",
        "/api/measurements",
        token,
        validBody,
      );
      return (await response.json()).id;
    },
  };
}

export type TestApi = ReturnType<typeof createTestApi>;
