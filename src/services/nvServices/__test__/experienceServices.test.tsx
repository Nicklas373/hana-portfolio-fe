// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode } from "react";
import { renderHook, waitFor } from "@testing-library/react";
import { describe, afterEach, vi, it, expect } from "vitest";
import * as experienceApi from "../../nvApi/experience";
import {
  experienceListMock,
  experienceMock,
} from "../../../constants/appTestConstant";
import { experienceMap, experienceListMap } from "../../../interfaces/request";
import { useExperience, useExperienceList } from "../experienceService";

const mockExperienceTest: experienceMap = experienceMock;
const mockExperienceListTest: experienceListMap = experienceListMock;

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

describe("useExperienceTest", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("Mocking experience query success", async () => {
    const mockResponse = {
      success: true,
      message: "OK",
      data: {
        experience: [mockExperienceTest],
      },
      error: "",
    };

    const getExperienceSpy = vi
      .spyOn(experienceApi, "getExperience")
      .mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useExperience(), {
      wrapper: queryWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(getExperienceSpy).toHaveBeenCalledTimes(1);
    expect(result.current.data).toEqual(mockResponse);
  });
});

describe("useExperienceListTest", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("Mocking experience list query success", async () => {
    const mockResponse = {
      success: true,
      message: "OK",
      data: {
        experienceList: [mockExperienceListTest],
      },
      error: "",
    };

    const getExperienceListSpy = vi
      .spyOn(experienceApi, "getExperienceList")
      .mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useExperienceList("myCompany"), {
      wrapper: queryWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(getExperienceListSpy).toHaveBeenCalledTimes(1);
    expect(result.current.data).toEqual(mockResponse);
  });
});
