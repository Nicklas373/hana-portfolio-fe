import {
  experienceListResponseMap,
  experienceResponseMap,
} from "../../interfaces/request";
import { nvApiFetch } from "./baseApi";

export const getExperience = async () => {
  return await nvApiFetch<experienceResponseMap>("/experience", {
    method: "GET",
  });
};

export const getExperienceList = async (company: string) => {
  return await nvApiFetch<experienceListResponseMap>(
    `/experience/list?company=${encodeURIComponent(company)}`,
    { method: "GET" },
  );
};
