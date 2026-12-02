import { beforeEach, describe, expect, it } from "vitest";
import { createTestApi, validProfile, type TestApi } from "./helpers.js";

describe("profile endpoints", () => {
  let api: TestApi;

  beforeEach(() => {
    api = createTestApi();
  });

  it("saves the profile and returns the same data on the next read", async () => {
    // Arrange
    const token = await api.signUp();

    // Act
    const updateResponse = await api.updateProfile(token, validProfile);
    const savedProfile = await (await api.getProfile(token)).json();

    // Assert
    expect(updateResponse.status).toBe(200);
    expect(savedProfile).toMatchObject(validProfile);
  });
});
