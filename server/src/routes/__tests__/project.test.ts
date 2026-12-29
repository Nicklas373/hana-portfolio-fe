import { afterEach, describe, expect, it, vi } from "vitest";
import request from "supertest";
import app from "../../app";
import { projects as mockProjectData } from "../../constants/appTest";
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

describe("getProjectTest", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("Mocking project data success", async () => {
    const mockResponse = {
      success: true,
      message: "OK",
      data: {
        project: [mockProjectData],
      },
      error: null,
    };

    vi.mocked(hnApiFetch).mockResolvedValue(
      createMockResponse(mockResponse, 200),
    );

    const response = await request(app).get(`${baseApiPath}/project`);

    expect(hnApiFetch).toHaveBeenCalledTimes(1);
    expect(hnApiFetch).toHaveBeenCalledWith("/api/v1/project", {
      method: "GET",
    });
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.project).toHaveLength(1);
    expect(response.body.data.project[0]).toMatchObject({
      name: expect.any(String),
      description: expect.any(String),
      techstack: expect.any(Array),
      link: expect.any(String),
      source: expect.any(String),
      icons: expect.any(String),
    });
  });
});
