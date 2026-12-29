import {
  useContact,
  useContactPost,
} from "../../services/nvServices/contactServices";

export function useContactHooks() {
  const {
    data: contact,
    isLoading,
    isFetched: contactFetched,
    error: contactError,
    refetch,
  } = useContact();

  return {
    contact,
    isWait: isLoading,
    contactFetched,
    contactError,
    refetch,
  };
}

export function useContactPostHooks() {
  const {
    mutate: submitContact,
    mutateAsync: submitContactAsync,
    data,
    isPending: isWait,
    isSuccess,
    isError,
    error: contactError,
    reset,
  } = useContactPost();

  return {
    submitContact,
    submitContactAsync,
    contact: data?.data?.contact ?? [],
    isWait,
    isSuccess,
    isError,
    contactError,
    reset,
  };
}
