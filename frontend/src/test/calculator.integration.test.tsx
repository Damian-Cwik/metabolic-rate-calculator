import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CalculatorForm } from "@/components/CalculatorForm";
import { ResultCard } from "@/components/ResultCard";

const emptyValues = {
  sex: "",
  weightKg: "",
  heightCm: "",
  age: "",
  activityLevel: "",
};

async function fillCalculatorForm(weightKg: string) {
  const user = userEvent.setup();
  await user.selectOptions(screen.getByLabelText("Płeć"), "male");
  await user.type(screen.getByLabelText("Waga (kg)"), weightKg);
  await user.type(screen.getByLabelText("Wzrost (cm)"), "180");
  await user.type(screen.getByLabelText("Wiek (lata)"), "30");
  await user.selectOptions(
    screen.getByLabelText("Poziom aktywności"),
    "moderate",
  );
  await user.click(screen.getByRole("button", { name: "Oblicz" }));
}

describe("calculator form", () => {
  it("submits the entered values as numbers", async () => {
    // Arrange
    const onSubmit = vi.fn();
    render(
      <CalculatorForm
        initialValues={emptyValues}
        isSubmitting={false}
        onSubmit={onSubmit}
      />,
    );

    // Act
    await fillCalculatorForm("80");

    // Assert
    expect(onSubmit).toHaveBeenCalledWith({
      sex: "male",
      weightKg: 80,
      heightCm: 180,
      age: 30,
      activityLevel: "moderate",
    });
  });

  it("shows a validation message and does not submit a weight below 20 kg", async () => {
    // Arrange
    const onSubmit = vi.fn();
    render(
      <CalculatorForm
        initialValues={emptyValues}
        isSubmitting={false}
        onSubmit={onSubmit}
      />,
    );

    // Act
    await fillCalculatorForm("19");

    // Assert
    expect(
      screen.getByText("Waga musi wynosić co najmniej 20 kg"),
    ).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });
});

describe("result card", () => {
  it("saves the result on click and disables the button once it is saved", async () => {
    // Arrange
    const result = {
      bmi: 24.7,
      bmiCategory: "normal",
      bmr: 1780,
      tdee: 2759,
    } as const;
    const onSave = vi.fn();
    const { rerender } = render(
      <ResultCard
        result={result}
        isSaving={false}
        isSaved={false}
        onSave={onSave}
      />,
    );

    // Act
    await userEvent.click(
      screen.getByRole("button", { name: "Zapisz w historii" }),
    );
    rerender(
      <ResultCard
        result={result}
        isSaving={false}
        isSaved={true}
        onSave={onSave}
      />,
    );

    // Assert
    expect(onSave).toHaveBeenCalledTimes(1);
    expect(
      screen.getByRole("button", { name: "Zapisano w historii" }),
    ).toBeDisabled();
  });

  it("shows BMI with its category, BMR and TDEE", () => {
    // Arrange
    const result = {
      bmi: 24.7,
      bmiCategory: "normal",
      bmr: 1780,
      tdee: 2759,
    } as const;

    // Act
    render(
      <ResultCard
        result={result}
        isSaving={false}
        isSaved={false}
        onSave={vi.fn()}
      />,
    );

    // Assert
    expect(screen.getByTestId("result-BMI")).toHaveTextContent("24.7");
    expect(screen.getByText("Waga prawidłowa")).toBeInTheDocument();
    expect(screen.getByTestId("result-BMR")).toHaveTextContent("1780 kcal");
    expect(screen.getByTestId("result-TDEE")).toHaveTextContent("2759 kcal");
  });
});
