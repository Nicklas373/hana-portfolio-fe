// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import {
  applicationNotFoundAction,
  applicationNotFoundCode,
  applicationNotFoundDescription,
  applicationNotFoundTitle,
} from "../../../constants/appConstant";
import NotFound from "../NotFound";

describe("NotFound", () => {
  it("renders 404 details, attempted path, and home link", () => {
    render(
      <MemoryRouter initialEntries={["/missing-page"]}>
        <NotFound />
      </MemoryRouter>,
    );

    expect(screen.getByText(applicationNotFoundCode)).toBeTruthy();
    expect(screen.getByText(applicationNotFoundTitle)).toBeTruthy();
    expect(screen.getByText(applicationNotFoundDescription)).toBeTruthy();
    expect(screen.getByText("/missing-page")).toBeTruthy();

    const homeLink = screen.getByRole("link", {
      name: applicationNotFoundAction,
    });
    expect(homeLink.getAttribute("href")).toBe("/");
  });
});
