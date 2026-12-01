import { describe, expect, it } from "vitest";
import { calculateTdee } from "./tdee.js";

describe("calculateTdee", () => {
  it("multiplies BMR 1780 by the moderate activity factor 1.55", () => {
    // Arrange
    const bmr = 1780;

    // Act
    const tdee = calculateTdee(bmr, "moderate");

    // Assert
    expect(tdee).toBe(2759);
  });
});
