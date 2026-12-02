import { AxiosError, type AxiosResponse } from "axios";
import { describe, expect, it } from "vitest";
import { getErrorMessage } from "./errors";

describe("getErrorMessage", () => {
  it("returns the message sent by the backend", () => {
    // Arrange
    const response = {
      status: 401,
      data: { message: "Invalid email or password" },
    } as AxiosResponse;
    const error = new AxiosError(
      "Request failed",
      "ERR_BAD_REQUEST",
      undefined,
      undefined,
      response,
    );

    // Act
    const message = getErrorMessage(error);

    // Assert
    expect(message).toBe("Invalid email or password");
  });

  it("returns a default message when the server did not respond", () => {
    // Arrange
    const error = new AxiosError("Network Error", "ERR_NETWORK");

    // Act
    const message = getErrorMessage(error);

    // Assert
    expect(message).toBe("Coś poszło nie tak. Spróbuj ponownie.");
  });
});
