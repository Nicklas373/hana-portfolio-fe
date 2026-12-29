import { useQuery } from "@tanstack/react-query";
import { getProject } from "../nvApi/project";

export const useProject = () => {
  return useQuery({
    queryKey: ["project"],
    queryFn: () => getProject(),
    enabled: true,
    refetchOnWindowFocus: false,
  });
};
