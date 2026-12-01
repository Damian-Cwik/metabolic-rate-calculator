import { describe, expect, it } from "vitest";
import { registerSchema } from "./auth.schema.js";

describe("registerSchema", () => {
  it("rejects a password shorter than 8 characters", () => {
    // Arrange
    const input = { email: "user@example.com", password: "short" };

    // Act
    const result = registerSchema.safeParse(input);

    // Assert
    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toBe(
      "Password must be at least 8 characters",
    );
  });
});
