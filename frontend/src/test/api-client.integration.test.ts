import { AxiosError, type InternalAxiosRequestConfig } from "axios";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { useAuth } from "@/hooks/useAuth";
import { apiClient } from "@/services/apiClient";

describe("apiClient", () => {
  const originalAdapter = apiClient.defaults.adapter;

  beforeEach(() => {
    vi.stubGlobal("location", { ...window.location, assign: vi.fn() });
  });

  afterEach(() => {
    apiClient.defaults.adapter = originalAdapter;
    vi.unstubAllGlobals();
    useAuth.setState({ token: null, user: null });
  });

  it("sends the token and signs the user out when the server answers 401", async () => {
    // Arrange
    useAuth.setState({ token: "jwt-token", user: null });
    let sentAuthorization: unknown;
    apiClient.defaults.adapter = (config: InternalAxiosRequestConfig) => {
      sentAuthorization = config.headers.Authorization;
      const response = {
        status: 401,
        data: {},
        statusText: "",
        headers: {},
        config,
      };
      return Promise.reject(
        new AxiosError(
          "Unauthorized",
          "ERR_BAD_REQUEST",
          config,
          null,
          response,
        ),
      );
    };

    // Act
    const request = apiClient.get("/measurements");

    // Assert
    await expect(request).rejects.toBeInstanceOf(AxiosError);
    expect(sentAuthorization).toBe("Bearer jwt-token");
    expect(useAuth.getState().token).toBeNull();
    expect(window.location.assign).toHaveBeenCalledWith("/login");
  });
});
