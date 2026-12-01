import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "./password.js";

describe("password hashing", () => {
  it("does not store the plain password and accepts only the correct one", async () => {
    // Arrange
    const password = "correct-horse-battery";

    // Act
    const passwordHash = await hashPassword(password);
    const isCorrectAccepted = await verifyPassword(passwordHash, password);
    const isWrongAccepted = await verifyPassword(passwordHash, "wrong-password");

    // Assert
    expect(passwordHash).not.toContain(password);
    expect(isCorrectAccepted).toBe(true);
    expect(isWrongAccepted).toBe(false);
  });
});
