import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { config } from "../../lib/config";
import { nvErrorWrapper } from "../../lib/wrapper/errorWrapper";
import { hnApiFetch } from "../hnapiServices";
import { contact, contactInsert, experience } from "../../constants/appTest";
import { contactInsertMap, contactMap } from "../../interface/contact";
import { experienceMap } from "../../interface/experience";
import {
  APP_GENERIC_ERROR_HANDLER,
  APP_REQUEST_ERROR,
} from "../../constants/app";

const mockExperienceTest: experienceMap = experience;
const mockContactInsertTest: contactMap = contact;
const mockContactResponseTest: contactInsertMap = contactInsert;

describe("hnApiTest", () => {
  const fetchMock = vi.fn();

  beforeEach(() => {
    vi.stubGlobal("fetch", fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.clearAllMocks();
  });

  it("Mock get responses", async () => {
    const mockExpectedResponse = {
      success: true,
      message: "OK",
      data: {
        experience: [mockExperienceTest],
      },
      error: null,
    };

    const mockResponse = new Response(JSON.stringify(mockExpectedResponse), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });

    fetchMock.mockResolvedValue(mockResponse);

    const result = await hnApiFetch("/api/v1/experience", { method: "GET" });

    expect(result).toBe(mockResponse);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock).toHaveBeenCalledWith(
      `${config.app.remoteUrl}/api/v1/experience`,
      expect.objectContaining({
        method: "GET",
        headers: {
          Authorization: `x-hana-key ${config.app.apiKey}`,
          "Content-Type": "application/json",
        },
        signal: expect.any(AbortSignal),
      }),
    );
  });

  it("Mock post response", async () => {
    const mockExpectedResponse = {
      success: true,
      message: "OK",
      data: {
        contact: [mockContactResponseTest],
      },
      error: null,
    };

    const mockResponse = new Response(JSON.stringify(mockExpectedResponse), {
      status: 201,
    });

    fetchMock.mockResolvedValue(mockResponse);

    await hnApiFetch("/api/v1/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(mockContactInsertTest),
    });

    expect(fetchMock).toHaveBeenCalledWith(
      `${config.app.remoteUrl}/api/v1/contact`,
      expect.objectContaining({
        method: "POST",
        body: JSON.stringify(mockContactInsertTest),
        headers: {
          Authorization: `x-hana-key ${config.app.apiKey}`,
          "Content-Type": "application/json",
        },
      }),
    );
  });

  it("Mock validation test", async () => {
    const errorPayload = {
      body: {
        message: APP_REQUEST_ERROR,
        error: APP_GENERIC_ERROR_HANDLER,
      },
    };

    fetchMock.mockResolvedValue(
      new Response(JSON.stringify(errorPayload), {
        status: 401,
        headers: { "Content-Type": "application/json" },
      }),
    );

    await expect(hnApiFetch("/api/v1/contact")).rejects.toMatchObject({
      name: "NVErrorWrapper",
      success: false,
      status: 401,
      message: APP_REQUEST_ERROR,
      data: [],
      error: APP_GENERIC_ERROR_HANDLER,
    });
  });

  it("Mock non JSON format test", async () => {
    fetchMock.mockResolvedValue(
      new Response("<html>Bad Gateway</html>", {
        status: 502,
        headers: { "Content-Type": "text/html" },
      }),
    );

    await expect(hnApiFetch("/api/v1/experience")).rejects.toBeInstanceOf(
      nvErrorWrapper,
    );

    fetchMock.mockResolvedValueOnce(
      new Response("<html>Bad Gateway</html>", {
        status: 502,
        headers: { "Content-Type": "text/html" },
      }),
    );

    try {
      await hnApiFetch("/api/v1/experience");
      expect.unreachable("Expected hnApiFetch to throw nvErrorWrapper");
    } catch (error) {
      expect(error).toBeInstanceOf(nvErrorWrapper);
      const wrapped = error as nvErrorWrapper;
      expect(wrapped.success).toBe(false);
      expect(wrapped.status).toBe(502);
      expect(wrapped.message).toBe(APP_GENERIC_ERROR_HANDLER);
      expect(wrapped.data).toEqual([]);
      expect(wrapped.error).not.toBe("");
    }
  });

  it("Mock network test", async () => {
    const timeoutError = new DOMException(
      "The operation timed out",
      "TimeoutError",
    );
    fetchMock.mockRejectedValue(timeoutError);

    await expect(hnApiFetch("/api/v1/project")).rejects.toThrow(
      "The operation timed out",
    );
  });
});
