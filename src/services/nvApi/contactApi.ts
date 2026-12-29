import {
  contactInsertResponseMap,
  contactResponseMap,
  type contactMap,
} from "../../interfaces/request";
import { nvApiFetch } from "./baseApi";

export const getContact = async () => {
  return await nvApiFetch<contactResponseMap>(`/contact`, { method: "GET" });
};

export const postContact = async (contactBody: contactMap) => {
  return await nvApiFetch<contactInsertResponseMap>("/contact", {
    method: "POST",
    body: JSON.stringify(contactBody),
  });
};
