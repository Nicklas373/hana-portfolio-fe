import { useQuery } from "@tanstack/react-query";
import { getExperience, getExperienceList } from "../nvApi/experience";

export const useExperience = () => {
  return useQuery({
    queryKey: ["experience"],
    queryFn: () => getExperience(),
    enabled: true,
    refetchOnWindowFocus: false,
  });
};

export const useExperienceList = (company: string) => {
  return useQuery({
    queryKey: ["experienceList", company],
    queryFn: () => getExperienceList(company),
    enabled: Boolean(company),
    refetchOnWindowFocus: false,
  });
};
