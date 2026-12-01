import { describe, expect, it } from "vitest";
import { calculateBmi, classifyBmi } from "./bmi.js";

describe("calculateBmi", () => {
  it("returns 24.7 for 80 kg and 180 cm", () => {
    // Arrange
    const weightKg = 80;
    const heightCm = 180;

    // Act
    const bmi = calculateBmi(weightKg, heightCm);

    // Assert
    expect(bmi).toBe(24.7);
  });
});

describe("classifyBmi", () => {
  it("returns underweight below 18.5 and normal at exactly 18.5", () => {
    // Arrange
    const justBelowLimit = 18.4;
    const atLimit = 18.5;

    // Act
    const categoryBelow = classifyBmi(justBelowLimit);
    const categoryAt = classifyBmi(atLimit);

    // Assert
    expect(categoryBelow).toBe("underweight");
    expect(categoryAt).toBe("normal");
  });

  it("returns overweight at exactly 25 and obese at exactly 30", () => {
    // Arrange
    const overweightLimit = 25;
    const obeseLimit = 30;

    // Act
    const overweightCategory = classifyBmi(overweightLimit);
    const obeseCategory = classifyBmi(obeseLimit);

    // Assert
    expect(overweightCategory).toBe("overweight");
    expect(obeseCategory).toBe("obese");
  });
});
