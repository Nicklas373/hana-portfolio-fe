import { useProject } from "../../services/nvServices/projectService";

export function useProjectHooks() {
  const {
    data: projects,
    isLoading,
    isFetched: projectFetched,
    error,
    refetch,
  } = useProject();

  return {
    projects: projects?.data?.project ?? [],
    isWait: isLoading,
    projectFetched,
    error,
    refetch,
  };
}
