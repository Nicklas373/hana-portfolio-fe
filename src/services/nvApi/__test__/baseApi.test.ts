import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  NV_API_BASE,
  NV_GENERIC_ERROR_HANDLER,
  NV_UNEXPECTED_ERROR,
} from "../../../constants/nvConstant";
import { nvApiFetch } from "../baseApi";
import {
  contactMock,
  experienceMock,
} from "../../../constants/appTestConstant";
import { contactMap, experienceMap } from "../../../interfaces/request";

const mockExperienceTest: experienceMap = experienceMock;
const mockContactInsertTest: contactMap = contactMock;

describe("nvApi Test", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("Mock get responses", async () => {
    const mockResponse = {
      success: true,
      message: "OK",
      data: {
        experience: [mockExperienceTest],
      },
      error: null,
    };

    const mockFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify(mockResponse), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    vi.stubGlobal("fetch", mockFetch);

    const result = await nvApiFetch<typeof mockExperienceTest>("/experience", {
      method: "GET",
    });

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining(`${NV_API_BASE}/experience`),
      expect.objectContaining({
        headers: expect.objectContaining({
          "Content-Type": "application/json",
        }),
      }),
    );
    expect(result).toEqual(mockResponse);
  });

  it("Mock post response", async () => {
    const mockResponse = {
      success: true,
      message: "OK",
      data: {
        contact: [mockContactInsertTest],
      },
      error: null,
    };

    const mockFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify(mockResponse), {
        status: 201,
        headers: { "Content-Type": "application/json" },
      }),
    );

    vi.stubGlobal("fetch", mockFetch);

    await nvApiFetch("/contact", {
      method: "POST",
      body: JSON.stringify(mockContactInsertTest),
      headers: {
        Authorization: "Bearer mock-token",
        "Content-Type": "application/json",
      },
    });

    expect(mockFetch).toHaveBeenCalledWith(`${NV_API_BASE}/contact`, {
      method: "POST",
      body: JSON.stringify(mockContactInsertTest),
      headers: {
        Authorization: "Bearer mock-token",
        "Content-Type": "application/json",
      },
    });
  });

  it("Mock business validation", async () => {
    const errorPayload = {
      body: {
        message: "Business validation",
        error: "Missing required parameters",
      },
    };

    const mockFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify(errorPayload), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      }),
    );

    vi.stubGlobal("fetch", mockFetch);

    await expect(nvApiFetch("/experience/list")).rejects.toMatchObject({
      message: "Business validation",
      businessTitle: "Business validation",
      businessMessage: "Missing required parameters",
    });
  });

  it("Mock unexpected error", async () => {
    const mockFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify({}), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      }),
    );

    vi.stubGlobal("fetch", mockFetch);

    await expect(nvApiFetch("/experience")).rejects.toMatchObject({
      message: NV_UNEXPECTED_ERROR,
      businessTitle: NV_UNEXPECTED_ERROR,
      businessMessage: NV_GENERIC_ERROR_HANDLER,
    });
  });

  it("Mock top-level Express error response", async () => {
    const errorPayload = {
      success: false,
      status: 400,
      message: "Request error",
      data: [],
      error: "Validation failed",
    };

    const mockFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify(errorPayload), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      }),
    );

    vi.stubGlobal("fetch", mockFetch);

    await expect(
      nvApiFetch("/contact", { method: "POST" }),
    ).rejects.toMatchObject({
      message: "Request error",
      businessTitle: "Request error",
      businessMessage: "Validation failed",
    });
  });

  it("Mock non-JSON error response", async () => {
    const mockFetch = vi.fn().mockResolvedValue(
      new Response("<html>Bad Gateway</html>", {
        status: 502,
        headers: { "Content-Type": "text/html" },
      }),
    );

    vi.stubGlobal("fetch", mockFetch);

    await expect(nvApiFetch("/experience")).rejects.toMatchObject({
      message: NV_UNEXPECTED_ERROR,
      businessTitle: NV_UNEXPECTED_ERROR,
      businessMessage: NV_GENERIC_ERROR_HANDLER,
    });
  });

  it("Mock network error", async () => {
    const mockFetch = vi
      .fn()
      .mockRejectedValue(new TypeError("Failed to fetch"));
    vi.stubGlobal("fetch", mockFetch);

    await expect(nvApiFetch("/experience")).rejects.toThrow("Failed to fetch");
  });
});
