import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { ProfileForm } from "@/components/ProfileForm";
import { useAuth } from "@/hooks/useAuth";
import { updateProfile } from "@/services/userApi";
import type { User } from "@/types/api";

vi.mock("@/services/userApi", () => ({ updateProfile: vi.fn() }));

const savedUser: User = {
  id: "user-1",
  email: "user@example.com",
  sex: "female",
  birthDate: "2000-01-01",
  heightCm: 165,
  activityLevel: "light",
  createdAt: "2026-11-20T16:00:00.000Z",
};

describe("profile form", () => {
  beforeEach(() => {
    useAuth.setState({ token: "token", user: { ...savedUser, sex: null } });
  });

  it("sends the entered profile to the API and stores the saved user", async () => {
    // Arrange
    vi.mocked(updateProfile).mockResolvedValue(savedUser);
    const user = userEvent.setup();
    render(<ProfileForm />);

    // Act
    await user.selectOptions(screen.getByLabelText("Płeć"), "female");
    fireEvent.change(screen.getByLabelText("Data urodzenia"), {
      target: { value: "2000-01-01" },
    });
    await user.clear(screen.getByLabelText("Wzrost (cm)"));
    await user.type(screen.getByLabelText("Wzrost (cm)"), "165");
    await user.selectOptions(
      screen.getByLabelText("Domyślny poziom aktywności"),
      "light",
    );
    await user.click(screen.getByRole("button", { name: "Zapisz profil" }));

    // Assert
    await waitFor(() => expect(useAuth.getState().user?.sex).toBe("female"));
    expect(updateProfile).toHaveBeenCalledWith({
      sex: "female",
      birthDate: "2000-01-01",
      heightCm: 165,
      activityLevel: "light",
    });
  });
});
