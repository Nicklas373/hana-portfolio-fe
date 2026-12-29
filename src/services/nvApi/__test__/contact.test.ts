import { afterEach, describe, expect, it, vi } from "vitest";

import { NV_API_BASE } from "../../../constants/nvConstant";
import { contactInsertMap, contactMap } from "../../../interfaces/request";
import {
  contactInsertMock,
  contactMock,
} from "../../../constants/appTestConstant";
import { getContact, postContact } from "../contactApi";

const mockContactMock: contactMap = contactMock;
const mockContactInsertMock: contactInsertMap = contactInsertMock;

describe("getContactTest", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("Mocking contact data success", async () => {
    const mockResponse = {
      success: true,
      message: "OK",
      data: {
        contact: [mockContactMock],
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

    const result = await getContact();
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining(`${NV_API_BASE}/contact`),
      expect.objectContaining({
        method: "GET",
        headers: expect.objectContaining({
          "Content-Type": "application/json",
        }),
      }),
    );
    expect(result).toEqual(mockResponse);
    expect(result.data.contact).toHaveLength(1);
    expect(result.data.contact[0].email).toBe("myEmail@mail.com");
    expect(result.data.contact[0].fullname).toBe("myName");
    expect(result.data.contact[0].message).toBe("myMessage");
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

    const mockFetch = vi.fn().mockResolvedValue(
      new Response(JSON.stringify(mockResponse), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    vi.stubGlobal("fetch", mockFetch);

    const result = await getContact();
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining(`${NV_API_BASE}/contact`),
      expect.objectContaining({
        method: "GET",
        headers: expect.objectContaining({
          "Content-Type": "application/json",
        }),
      }),
    );
    expect(result).toEqual(mockResponse);
    expect(result.data.contact).toHaveLength(0);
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
        contact: [mockContactInsertMock],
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

    const result = await postContact(contactMock);
    expect(mockFetch).toHaveBeenCalledWith(
      expect.stringContaining(`${NV_API_BASE}/contact`),
      expect.objectContaining({
        method: "POST",
        headers: expect.objectContaining({
          "Content-Type": "application/json",
        }),
        body: expect.any(String),
      }),
    );
    expect(result).toEqual(mockResponse);
    expect(result.data.contact).toHaveLength(1);
    expect(result.data.contact[0]).toMatchObject({
      messageid: expect.any(String),
    });
  });
});
