import { afterEach, describe, expect, it, vi } from "vitest";
import request from "supertest";
import app from "../../app";
import { config } from "../../lib/config";

const baseApiPath = `${config.app.basePath ?? ""}/api/v1`;

describe("getHealthTest", () => {
  it("mock health test", async () => {
    const response = await request(app).get(`${baseApiPath}/health`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({
      success: true,
      message: "Healthy upstream",
      data: [],
      error: null,
    });
  });
});

describe("subpath basePath routing", () => {
  afterEach(() => {
    vi.doUnmock("../../lib/config");
    vi.resetModules();
  });

  it("serves health and returns 404 JSON for unknown API routes under custom basePath", async () => {
    vi.resetModules();
    vi.doMock("../../lib/config", () => ({
      config: {
        ...config,
        app: {
          ...config.app,
          basePath: "/dickyherlambang/",
        },
      },
    }));

    const { default: subpathApp } = await import("../../app");

    const healthRes = await request(subpathApp).get(
      "/dickyherlambang/api/v1/health",
    );
    expect(healthRes.status).toBe(200);
    expect(healthRes.body).toMatchObject({ success: true });

    const missingApiRes = await request(subpathApp).get(
      "/dickyherlambang/api/v1/unknown",
    );
    expect(missingApiRes.status).toBe(404);
    expect(missingApiRes.body).toMatchObject({ success: false, status: 404 });
  });
});
