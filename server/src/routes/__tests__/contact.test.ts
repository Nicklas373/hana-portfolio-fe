import { afterEach, describe, expect, it, vi } from "vitest";
import request from "supertest";
import app from "../../app";
import {
  contact,
  contactInsert,
  contact as mockContactData,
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

describe("getContactTest", () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it("Mocking contact data success", async () => {
    const mockResponse = {
      success: true,
      message: "OK",
      data: {
        contact: [mockContactData],
      },
      error: null,
    };

    vi.mocked(hnApiFetch).mockResolvedValue(
      createMockResponse(mockResponse, 200),
    );

    const response = await request(app).get(`${baseApiPath}/contact`);

    expect(hnApiFetch).toHaveBeenCalledTimes(1);
    expect(hnApiFetch).toHaveBeenCalledWith("/api/v1/contact", {
      method: "GET",
    });
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.contact).toHaveLength(1);
    expect(response.body.data.contact[0]).toMatchObject({
      fullname: expect.any(String),
      email: expect.any(String),
      message: expect.any(String),
      turnstileToken: expect.any(String),
    });
  });

  it("Mocking contact data success with empty data", async () => {
    const mockResponse = {
      success: true,
      message: "OK",
      data: {
        contact: [],
      },
      error: null,
    };

    vi.mocked(hnApiFetch).mockResolvedValue(
      createMockResponse(mockResponse, 200),
    );

    const response = await request(app).get(`${baseApiPath}/contact`);

    expect(hnApiFetch).toHaveBeenCalledTimes(1);
    expect(hnApiFetch).toHaveBeenCalledWith("/api/v1/contact", {
      method: "GET",
    });
    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.contact).toHaveLength(0);
  });
});

describe("postContactTest", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("Mocking insert contact data success", async () => {
    const mockResponse = {
      success: true,
      message: "OK",
      data: {
        contact: [contactInsert],
      },
      error: null,
    };

    vi.mocked(hnApiFetch).mockResolvedValue(
      createMockResponse(mockResponse, 201),
    );

    const response = await request(app)
      .post(`${baseApiPath}/contact`)
      .send(contact)
      .set("Content-Type", "application/json");

    expect(hnApiFetch).toHaveBeenCalledTimes(1);
    expect(hnApiFetch).toHaveBeenCalledWith("/api/v1/contact", {
      method: "POST",
      body: JSON.stringify(contact),
    });
    expect(response.status).toBe(201);
    expect(response.body).toEqual(mockResponse);
  });
});

it("Mocking insert contact failed with malformed JSON", async () => {
  const response = await request(app)
    .post(`${baseApiPath}/contact`)
    .set("Content-Type", "application/json")
    .send(
      'fullname: "myName", email: "myEmail@mail.com", message: "myMessage", turnstileToken: "mock-token"',
    );

  expect(hnApiFetch).not.toHaveBeenCalled();
  expect(response.status).toBe(400);
  expect(response.body).toEqual({
    success: false,
    status: 400,
    message: "Malformed JSON request body.",
    data: [],
    error: null,
  });
});
