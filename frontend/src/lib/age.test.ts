import { describe, expect, it } from "vitest";
import { calculateAge } from "./age";

describe("calculateAge", () => {
  it("counts the current year when the birthday has already passed", () => {
    // Arrange
    const birthDate = "2004-06-15";
    const today = new Date(2026, 11, 2);

    // Act
    const age = calculateAge(birthDate, today);

    // Assert
    expect(age).toBe(22);
  });

  it("does not count the current year when the birthday is still ahead", () => {
    // Arrange
    const birthDate = "2004-12-20";
    const today = new Date(2026, 11, 2);

    // Act
    const age = calculateAge(birthDate, today);

    // Assert
    expect(age).toBe(21);
  });
});
