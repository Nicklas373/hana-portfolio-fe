// @vitest-environment jsdom
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactNode } from "react";
import { renderHook, waitFor } from "@testing-library/react";
import { describe, afterEach, vi, it, expect } from "vitest";
import * as projectApi from "../../nvApi/project";
import { projectsMock } from "../../../constants/appTestConstant";
import { projectMap } from "../../../interfaces/request";
import { useProject } from "../projectService";

const mockProjectTest: projectMap = projectsMock;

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

describe("useProjectTest", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("Mocking project query success", async () => {
    const mockResponse = {
      success: true,
      message: "OK",
      data: {
        project: [mockProjectTest],
      },
      error: "",
    };

    const getProjectSpy = vi
      .spyOn(projectApi, "getProject")
      .mockResolvedValue(mockResponse);

    const { result } = renderHook(() => useProject(), {
      wrapper: queryWrapper(),
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(getProjectSpy).toHaveBeenCalledTimes(1);
    expect(result.current.data).toEqual(mockResponse);
  });
});
