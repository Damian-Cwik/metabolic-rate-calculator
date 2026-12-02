import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { HistoryTable } from "@/components/HistoryTable";
import type { Measurement } from "@/types/api";

const measurement: Measurement = {
  id: "measurement-1",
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

describe("history table", () => {
  it("asks to delete the entry whose bin icon was clicked", async () => {
    // Arrange
    const onDelete = vi.fn();
    render(<HistoryTable measurements={[measurement]} onDelete={onDelete} />);

    // Act
    await userEvent.click(screen.getByRole("button", { name: "Usuń wpis" }));

    // Assert
    expect(onDelete).toHaveBeenCalledWith("measurement-1");
  });
});
