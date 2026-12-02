import { beforeEach, describe, expect, it } from "vitest";
import { createTestApi, validBody, type TestApi } from "./helpers.js";

describe("measurements endpoints", () => {
  let api: TestApi;

  beforeEach(() => {
    api = createTestApi();
  });

  it("saves a calculated measurement and returns it in the history", async () => {
    // Arrange
    const token = await api.signUp();

    // Act
    const createResponse = await api.createMeasurement(token);
    const created = await createResponse.json();
    const history = await (await api.listMeasurements(token)).json();

    // Assert
    expect(createResponse.status).toBe(201);
    expect(created).toMatchObject({ bmi: 24.7, bmr: 1780, tdee: 2759 });
    expect(history).toHaveLength(1);
    expect(history[0].id).toBe(created.id);
  });

  it("hides measurements of one user from another user", async () => {
    // Arrange
    const ownerToken = await api.signUp("owner@example.com");
    const strangerToken = await api.signUp("stranger@example.com");
    const id = await api.saveMeasurement(ownerToken);

    // Act
    const strangerHistory = await (
      await api.listMeasurements(strangerToken)
    ).json();
    const strangerGet = await api.getMeasurement(strangerToken, id);
    const strangerDelete = await api.deleteMeasurement(strangerToken, id);
    const ownerHistory = await (await api.listMeasurements(ownerToken)).json();

    // Assert
    expect(strangerHistory).toEqual([]);
    expect(strangerGet.status).toBe(404);
    expect(strangerDelete.status).toBe(404);
    expect(ownerHistory).toHaveLength(1);
  });

  it("deletes an own measurement so it can no longer be fetched", async () => {
    // Arrange
    const token = await api.signUp();
    const id = await api.saveMeasurement(token);

    // Act
    const deleteResponse = await api.deleteMeasurement(token, id);
    const getResponse = await api.getMeasurement(token, id);

    // Assert
    expect(deleteResponse.status).toBe(204);
    expect(getResponse.status).toBe(404);
  });

  it("rejects an invalid weight with 400 and saves nothing", async () => {
    // Arrange
    const token = await api.signUp();
    const tooLightBody = { ...validBody, weightKg: 19 };

    // Act
    const response = await api.createMeasurement(token, tooLightBody);
    const history = await (await api.listMeasurements(token)).json();

    // Assert
    expect(response.status).toBe(400);
    expect((await response.json()).message).toBe(
      "Weight must be at least 20 kg",
    );
    expect(history).toEqual([]);
  });
});
