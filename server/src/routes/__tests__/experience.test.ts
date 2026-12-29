import { afterEach, describe, expect, it, vi } from "vitest";
import request from "supertest";
import app from "../../app";
import {
  experience as mockExperienceData,
  experienceList as mockExperienceListData,
} from "../../constants/appTest";
import { config } from "../../lib/config";
import { hnApiFetch } from "../../services/hnapiServices";

vi.mock("../../services/hnapiServices", () => ({
  hnApiFetch: vi.fn(),
}));

const baseApiPath = `${config.app.basePath ?? ""}/api/v1`;

const createMockResponse = <T>(body: T, status = 200): Response =>
  ({
    status,
    json: vi.fn().mockResolvedValue(body),
  }) as unknown as Response;

describe("getExperienceTest", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("Mocking experience data success", async () => {
    const mockResponse = {
      success: true,
      message: "OK",
      data: {
        experience: [mockExperienceData],
      },
      error: null,
    };

    vi.mocked(hnApiFetch).mockResolvedValue(
      createMockResponse(mockResponse, 200),
    );

    const response = await request(app).get(`${baseApiPath}/experience`);

    expect(hnApiFetch).toHaveBeenCalledTimes(1);
    expect(hnApiFetch).toHaveBeenCalledWith("/api/v1/experience", {
      method: "GET",
    });
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.experience).toHaveLength(1);
    expect(response.body.data.experience[0]).toMatchObject({
      year: expect.any(String),
      position: expect.any(String),
      company: expect.any(String),
      companyUrl: expect.any(String),
      description: expect.any(String),
      subdescription: expect.any(String),
      skills: expect.any(Array),
    });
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

    vi.mocked(hnApiFetch).mockResolvedValue(
      createMockResponse(mockResponse, 200),
    );

    const response = await request(app).get(`${baseApiPath}/experience`);

    expect(hnApiFetch).toHaveBeenCalledTimes(1);
    expect(hnApiFetch).toHaveBeenCalledWith("/api/v1/experience", {
      method: "GET",
    });
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.experience).toHaveLength(0);
  });
});

describe("getExperienceListTest", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("Mocking experience list data success", async () => {
    const mockResponse = {
      success: true,
      message: "OK",
      data: {
        experienceList: [mockExperienceListData],
      },
      error: null,
    };

    vi.mocked(hnApiFetch).mockResolvedValue(
      createMockResponse(mockResponse, 200),
    );

    const response = await request(app)
      .get(`${baseApiPath}/experience/list`)
      .query({ company: "myCompanyName" });
    expect(hnApiFetch).toHaveBeenCalledTimes(1);
    expect(hnApiFetch).toHaveBeenCalledWith(
      "/api/v1/experience/list?company=myCompanyName",
      {
        method: "GET",
      },
    );
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.experienceList).toHaveLength(1);
    expect(response.body.data.experienceList[0]).toMatchObject({
      year: expect.any(String),
      position: expect.any(String),
      company: expect.any(String),
      joblist: expect.any(Array),
    });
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
    vi.mocked(hnApiFetch).mockResolvedValue(
      createMockResponse(mockResponse, 400),
    );
    const response = await request(app).get(`${baseApiPath}/experience/list`);
    expect(hnApiFetch).toHaveBeenCalledWith(
      "/api/v1/experience/list?company=",
      {
        method: "GET",
      },
    );
    expect(response.status).toBe(400);
  });

  it("encodes company query parameter safely", async () => {
    const mockResponse = {
      success: true,
      message: "OK",
      data: {
        experienceList: [mockExperienceListData],
      },
      error: null,
    };

    vi.mocked(hnApiFetch).mockResolvedValue(
      createMockResponse(mockResponse, 200),
    );

    const response = await request(app)
      .get(`${baseApiPath}/experience/list`)
      .query({ company: "PT Foo & Bar" });

    expect(hnApiFetch).toHaveBeenCalledWith(
      "/api/v1/experience/list?company=PT%20Foo%20%26%20Bar",
      {
        method: "GET",
      },
    );
    expect(response.status).toBe(200);
  });
});
