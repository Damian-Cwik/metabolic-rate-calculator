import {
  createMemoryHistory,
  createRouter,
  RouterProvider,
} from "@tanstack/react-router";
import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import { useAuth } from "@/hooks/useAuth";
import { routeTree } from "@/routeTree.gen";

function renderAppAt(path: string) {
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
  });
  render(<RouterProvider router={router} />);
}

describe("route guard", () => {
  beforeEach(() => {
    useAuth.setState({ token: null, user: null });
  });

  it("redirects a logged-out visitor from the calculator to the login page", async () => {
    // Arrange
    const path = "/";

    // Act
    renderAppAt(path);

    // Assert
    expect(await screen.findByText("Logowanie")).toBeInTheDocument();
    expect(screen.queryByText("Twoje dane")).not.toBeInTheDocument();
  });
});
