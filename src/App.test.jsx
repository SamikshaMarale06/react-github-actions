
/** @vitest-environment jsdom */

import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom/vitest";
import App from "./App";

describe("App Component", () => {
  it("renders Code Step By Step heading", () => {
    render(<App />);

    const heading = screen.getByRole("heading", {
      name: /code step by step/i,
    });

    expect(heading).toBeInTheDocument();
  });
});
