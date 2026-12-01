import { describe, expect, it } from "vitest";
import { calculateMeasurementResult } from "./measurement.js";

describe("calculateMeasurementResult", () => {
  it("combines BMI, BMR and TDEE for a moderately active man", () => {
    // Arrange
    const body = {
      sex: "male",
      weightKg: 80,
      heightCm: 180,
      age: 30,
      activityLevel: "moderate",
    } as const;

    // Act
    const result = calculateMeasurementResult(body);

    // Assert
    expect(result).toEqual({
      bmi: 24.7,
      bmiCategory: "normal",
      bmr: 1780,
      tdee: 2759,
    });
  });
});
