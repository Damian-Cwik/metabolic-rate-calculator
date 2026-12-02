import { beforeEach, describe, expect, it } from "vitest";
import { isSignedIn, useAuth } from "./useAuth";

const user = {
  id: "user-1",
  email: "user@example.com",
  sex: null,
  birthDate: null,
  heightCm: null,
  activityLevel: null,
  createdAt: "2026-11-20T16:00:00.000Z",
};

describe("useAuth", () => {
  beforeEach(() => {
    useAuth.setState({ token: null, user: null });
  });

  it("keeps the token and user after sign in and clears them after sign out", () => {
    // Arrange
    const { signIn, signOut } = useAuth.getState();

    // Act
    signIn({ token: "jwt-token", user });
    const stateAfterSignIn = useAuth.getState();
    const wasSignedIn = isSignedIn();
    signOut();

    // Assert
    expect(stateAfterSignIn.token).toBe("jwt-token");
    expect(stateAfterSignIn.user).toEqual(user);
    expect(wasSignedIn).toBe(true);
    expect(isSignedIn()).toBe(false);
    expect(useAuth.getState().user).toBeNull();
  });
});
