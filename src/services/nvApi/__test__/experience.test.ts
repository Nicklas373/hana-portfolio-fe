import { afterEach, describe, expect, it, vi } from "vitest";

import {
  experienceListMock,
  experienceMock,
} from "../../../constants/appTestConstant";
import { experienceListMap, experienceMap } from "../../../interfaces/request";
import { getExperience, getExperienceList } from "../experience";
import { NV_API_BASE } from "../../../constants/nvConstant";

const mockExperienceTest: experienceMap = experienceMock;
const mockExperienceListTest: experienceListMap = experienceListMock;

describe("getExperienceTest", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("Mocking experience data success", async () => {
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

    const result = await getExperience();
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining(`${NV_API_BASE}/experience`),
      expect.objectContaining({
        method: "GET",
        headers: expect.objectContaining({
          "Content-Type": "application/json",
        }),
      }),
    );
    expect(result).toEqual(mockResponse);
    expect(result.data.experience).toHaveLength(1);
    expect(result.data.experience[0].company).toBe("myCompanyName");
    expect(result.data.experience[0].year).toBe("myYear");
    expect(result.data.experience[0].skills).toHaveLength(1);
  });

  it("Mocking experience data success with empty data", async () => {
    const mockResponse = {
      success: true,
      message: "OK",
      data: {
        experience: [],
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

    const result = await getExperience();
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining(`${NV_API_BASE}/experience`),
      expect.objectContaining({
        method: "GET",
        headers: expect.objectContaining({
          "Content-Type": "application/json",
        }),
      }),
    );
    expect(result).toEqual(mockResponse);
    expect(result.data.experience).toHaveLength(0);
  });
});

describe("getExperienceListTest", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("Mocking experience list data success", async () => {
    const mockResponse = {
      success: true,
      message: "OK",
      data: {
        experienceList: [mockExperienceListTest],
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

    const result = await getExperienceList("myCompany");
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining(
        `${NV_API_BASE}/experience/list?company=myCompany`,
      ),
      expect.objectContaining({
        method: "GET",
        headers: expect.objectContaining({
          "Content-Type": "application/json",
        }),
      }),
    );
    expect(result).toEqual(mockResponse);
    expect(result.data.experienceList).toHaveLength(1);
    expect(result.data.experienceList[0].company).toBe("myCompanyName");
    expect(result.data.experienceList[0].year).toBe("myYear");
    expect(result.data.experienceList[0].joblist).toHaveLength(1);
  });

  it("Mocking experience data fail with empty company", async () => {
    const mockResponse = {
      success: false,
      message: "Business validation",
      data: {
        experienceList: [],
      },
      error: "Missing required parameters",
    };

    const mockFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify(mockResponse), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      }),
    );

    vi.stubGlobal("fetch", mockFetch);

    await expect(getExperienceList("")).rejects.toMatchObject({
      businessTitle: "Business validation",
      businessMessage: "Missing required parameters",
    });

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining(`${NV_API_BASE}/experience/list?company=`),
      expect.objectContaining({
        method: "GET",
        headers: expect.objectContaining({
          "Content-Type": "application/json",
        }),
      }),
    );
  });

  it("Mocking experience data fail with missing parameters", async () => {
    const mockResponse = {
      success: false,
      message: "Business validation",
      data: {
        experienceList: [],
      },
      error: "Missing required parameters",
    };

    const mockFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify(mockResponse), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      }),
    );

    vi.stubGlobal("fetch", mockFetch);

    await expect(getExperienceList("")).rejects.toMatchObject({
      businessTitle: "Business validation",
      businessMessage: "Missing required parameters",
    });

    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining(`${NV_API_BASE}/experience/list`),
      expect.objectContaining({
        method: "GET",
        headers: expect.objectContaining({
          "Content-Type": "application/json",
        }),
      }),
    );
  });
});
