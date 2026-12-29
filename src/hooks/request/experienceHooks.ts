import { useExperience } from "../../services/nvServices/experienceService";

export function useExperienceHooks() {
  const { data, isLoading, error, refetch } = useExperience();

  return {
    experienceRes: data?.data?.experience ?? [],
    experienceResError: error?.message ?? "",
    isExperienceLoading: isLoading,
    refetch,
  };
}
