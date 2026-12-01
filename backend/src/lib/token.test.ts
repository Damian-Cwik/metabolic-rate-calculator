import { describe, expect, it } from "vitest";
import { UnauthorizedError } from "./errors.js";
import { signToken, verifyToken } from "./token.js";

describe("verifyToken", () => {
  it("throws UnauthorizedError when the token was signed with a different secret", async () => {
    // Arrange
    const token = await signToken("user-1", "secret-used-for-signing");

    // Act
    const verification = verifyToken(token, "another-secret");

    // Assert
    await expect(verification).rejects.toBeInstanceOf(UnauthorizedError);
  });
});
