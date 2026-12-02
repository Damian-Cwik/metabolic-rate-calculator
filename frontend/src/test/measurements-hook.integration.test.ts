import { act, renderHook, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useMeasurements } from "@/hooks/useMeasurements";
import { deleteMeasurement, getMeasurements } from "@/services/measurementApi";
import type { Measurement } from "@/types/api";

vi.mock("@/services/measurementApi", () => ({
  getMeasurements: vi.fn(),
  deleteMeasurement: vi.fn(),
}));

function buildMeasurement(id: string): Measurement {
  return {
    id,
    createdAt: "2026-11-20T16:05:00.000Z",
    sex: "male",
    weightKg: 75,
    heightCm: 174,
    age: 22,
    activityLevel: "light",
    bmi: 24.8,
    bmiCategory: "normal",
    bmr: 1700,
    tdee: 2338,
  };
}

describe("useMeasurements", () => {
  it("loads the history and removes a deleted entry from it", async () => {
    // Arrange
    vi.mocked(getMeasurements).mockResolvedValue([
      buildMeasurement("a"),
      buildMeasurement("b"),
    ]);
    vi.mocked(deleteMeasurement).mockResolvedValue();
    const { result } = renderHook(() => useMeasurements());
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    // Act
    await act(async () => {
      await result.current.remove("a");
    });

    // Assert
    expect(deleteMeasurement).toHaveBeenCalledWith("a");
    expect(result.current.measurements.map((item) => item.id)).toEqual(["b"]);
  });
});
