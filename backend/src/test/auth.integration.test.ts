import { beforeEach, describe, expect, it } from "vitest";
import { createTestApi, type TestApi } from "./helpers.js";

describe("auth endpoints", () => {
  let api: TestApi;

  beforeEach(() => {
    api = createTestApi();
  });

  it("registers an account and returns a token without the password hash", async () => {
    // Arrange
    const credentials = { email: "user@example.com", password: "password123" };

    // Act
    const response = await api.register(credentials);
    const body = await response.json();

    // Assert
    expect(response.status).toBe(201);
    expect(body.token).toEqual(expect.any(String));
    expect(body.user.email).toBe("user@example.com");
    expect(body.user).not.toHaveProperty("passwordHash");
  });

  it("rejects registration with an already used email regardless of letter case", async () => {
    // Arrange
    await api.signUp("user@example.com");

    // Act
    const response = await api.register({
      email: "USER@Example.com",
      password: "password123",
    });

    // Assert
    expect(response.status).toBe(409);
    expect((await response.json()).message).toBe("Email is already registered");
  });

  it("logs in with correct credentials and returns a token that grants access", async () => {
    // Arrange
    await api.register({ email: "user@example.com", password: "password123" });

    // Act
    const loginResponse = await api.login({
      email: "user@example.com",
      password: "password123",
    });
    const { token } = await loginResponse.json();
    const historyResponse = await api.listMeasurements(token);

    // Assert
    expect(loginResponse.status).toBe(200);
    expect(historyResponse.status).toBe(200);
  });

  it("rejects login with a wrong password", async () => {
    // Arrange
    await api.register({ email: "user@example.com", password: "password123" });

    // Act
    const response = await api.login({
      email: "user@example.com",
      password: "wrong-password",
    });

    // Assert
    expect(response.status).toBe(401);
    expect((await response.json()).message).toBe("Invalid email or password");
  });

  it("rejects access to protected endpoints without a token", async () => {
    // Arrange
    const protectedPath = "/api/measurements";

    // Act
    const response = await api.requestWithoutToken(protectedPath);

    // Assert
    expect(response.status).toBe(401);
  });
});
