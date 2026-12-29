import { useMutation, useQuery } from "@tanstack/react-query";
import { getContact, postContact } from "../nvApi/contactApi";
import type { contactMap } from "../../interfaces/request";

export const useContact = () => {
  return useQuery({
    queryKey: ["contact"],
    queryFn: () => getContact(),
    enabled: true,
    refetchOnWindowFocus: false,
  });
};

export const useContactPost = () => {
  return useMutation({
    mutationFn: (contact: contactMap) => postContact(contact),
  });
};
