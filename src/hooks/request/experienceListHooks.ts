import { useExperienceList } from "../../services/nvServices/experienceService";

export function useExperienceListHooks(company: string) {
  const {
    data: experienceList,
    isLoading,
    isFetched: experienceListFetched,
    error,
    refetch,
  } = useExperienceList(company);

  return {
    experienceList: experienceList?.data?.experienceList ?? [],
    isWait: isLoading,
    experienceListFetched,
    error,
    refetch,
  };
}
