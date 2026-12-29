import { projectResponseMap } from "../../interfaces/request";
import { nvApiFetch } from "./baseApi";

export const getProject = async () => {
  return await nvApiFetch<projectResponseMap>(`/project`, { method: "GET" });
};
