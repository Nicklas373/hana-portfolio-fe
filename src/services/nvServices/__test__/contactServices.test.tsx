// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode } from "react";
import { act, renderHook, waitFor } from "@testing-library/react";
import {
  contactMock,
  contactInsertMock,
} from "../../../constants/appTestConstant";
import { contactMap, contactInsertMap } from "../../../interfaces/request";
import { describe, afterEach, vi, it, expect } from "vitest";
import * as contactApi from "../../nvApi/contactApi";
import { useContact, useContactPost } from "../contactServices";

const mockContactMock: contactMap = contactMock;
const mockContactInsertMock: contactInsertMap = contactInsertMock;

const queryWrapper = () => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  });

  return function ({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    );
  };
};

describe("useContactTest", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("Mocking contact query success", async () => {
    const mockResponse = {
      success: true,
      message: "OK",
      data: {
        contact: [mockContactMock],
      },
      error: "",
    };

    const getContactSpy = vi
      .spyOn(contactApi, "getContact")
      .mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useContact(), {
      wrapper: queryWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(getContactSpy).toHaveBeenCalledTimes(1);
    expect(result.current.data).toEqual(mockResponse);
  });
});

describe("useContactPostTest", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("Mocking insert contact mutation success", async () => {
    const mockResponse = {
      success: true,
      message: "OK",
      data: {
        contact: [mockContactInsertMock],
      },
      error: "",
    };

    const postContactSpy = vi
      .spyOn(contactApi, "postContact")
      .mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useContactPost(), {
      wrapper: queryWrapper(),
    });

    await act(async () => {
      await result.current.mutateAsync(mockContactMock);
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(postContactSpy).toHaveBeenCalledTimes(1);
    expect(postContactSpy).toHaveBeenCalledWith(mockContactMock);
    expect(result.current.data).toEqual(mockResponse);
  });
});
