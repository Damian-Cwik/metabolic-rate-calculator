import { describe, expect, it } from "vitest";
import { bodyDataSchema, registerSchema, validateForm } from "./validation";

const formValues = {
  sex: "male",
  weightKg: "80",
  heightCm: "180",
  age: "30",
  activityLevel: "moderate",
};

describe("validateForm", () => {
  it("converts text from form fields into numbers", () => {
    // Arrange
    const values = formValues;

    // Act
    const result = validateForm(bodyDataSchema, values);

    // Assert
    expect(result).toEqual({
      success: true,
      data: {
        sex: "male",
        weightKg: 80,
        heightCm: 180,
        age: 30,
        activityLevel: "moderate",
      },
    });
  });

  it("returns a Polish message for a weight below 20 kg", () => {
    // Arrange
    const values = { ...formValues, weightKg: "19" };

    // Act
    const result = validateForm(bodyDataSchema, values);

    // Assert
    expect(result).toEqual({
      success: false,
      errors: { weightKg: "Waga musi wynosić co najmniej 20 kg" },
    });
  });

  it("returns a Polish message for a password shorter than 8 characters", () => {
    // Arrange
    const values = { email: "user@example.com", password: "short" };

    // Act
    const result = validateForm(registerSchema, values);

    // Assert
    expect(result).toEqual({
      success: false,
      errors: { password: "Hasło musi mieć co najmniej 8 znaków" },
    });
  });
});
