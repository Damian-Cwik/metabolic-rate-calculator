import { describe, expect, it } from "vitest";
import { calculateBmr } from "./bmr.js";

describe("calculateBmr", () => {
  it("returns 1780 for a 30-year-old man weighing 80 kg and 180 cm tall", () => {
    // Arrange
    const input = { sex: "male", weightKg: 80, heightCm: 180, age: 30 } as const;

    // Act
    const bmr = calculateBmr(input);

    // Assert
    expect(bmr).toBe(1780);
  });

  it("returns 1345 for a 25-year-old woman weighing 60 kg and 165 cm tall", () => {
    // Arrange
    const input = { sex: "female", weightKg: 60, heightCm: 165, age: 25 } as const;

    // Act
    const bmr = calculateBmr(input);

    // Assert
    expect(bmr).toBe(1345);
  });
});
