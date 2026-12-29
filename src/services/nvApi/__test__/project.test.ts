import { afterEach, describe, expect, it, vi } from "vitest";

import { NV_API_BASE } from "../../../constants/nvConstant";
import { projectMap } from "../../../interfaces/request";
import { projectsMock } from "../../../constants/appTestConstant";
import { getProject } from "../project";

const mockProjectTest: projectMap = projectsMock;

describe("getProjectTest", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("Mocking project data success", async () => {
    const mockResponse = {
      success: true,
      message: "OK",
      data: {
        project: [mockProjectTest],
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

    const result = await getProject();
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining(`${NV_API_BASE}/project`),
      expect.objectContaining({
        method: "GET",
        headers: expect.objectContaining({
          "Content-Type": "application/json",
        }),
      }),
    );
    expect(result).toEqual(mockResponse);
    expect(result.data.project).toHaveLength(1);
    expect(result.data.project[0].name).toBe("myProjectName");
    expect(result.data.project[0].description).toBe("myProjectDescription");
    expect(result.data.project[0].techstack).toHaveLength(3);
  });

  it("Mocking experience data success with empty data", async () => {
    const mockResponse = {
      success: true,
      message: "OK",
      data: {
        project: [],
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

    const result = await getProject();
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining(`${NV_API_BASE}/project`),
      expect.objectContaining({
        method: "GET",
        headers: expect.objectContaining({
          "Content-Type": "application/json",
        }),
      }),
    );
    expect(result).toEqual(mockResponse);
    expect(result.data.project).toHaveLength(0);
  });
});
