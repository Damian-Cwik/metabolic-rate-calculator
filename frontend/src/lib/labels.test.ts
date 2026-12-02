import { describe, expect, it } from "vitest";
import { ACTIVITY_LEVEL_VALUES, SEX_VALUES } from "@/types/body";
import { ACTIVITY_LABELS, SEX_LABELS } from "./labels";

describe("labels", () => {
  it("has a label for every sex and activity level", () => {
    // Arrange
    const expectedSexes = [...SEX_VALUES].sort();
    const expectedLevels = [...ACTIVITY_LEVEL_VALUES].sort();

    // Act
    const labeledSexes = Object.keys(SEX_LABELS).sort();
    const labeledLevels = Object.keys(ACTIVITY_LABELS).sort();

    // Assert
    expect(labeledSexes).toEqual(expectedSexes);
    expect(labeledLevels).toEqual(expectedLevels);
  });
});
