import { Form } from "react-router-dom";

type errorResponseTypes = {
  title: string;
  reason: string | null;
  code: string;
};

type errorWrapper = Error & {
  businessTitle: string;
  businessMessage?: string;
};

type FormSubmitHandler = NonNullable<
  React.ComponentProps<typeof Form>["onSubmit"]
>;

export type { errorResponseTypes, errorWrapper, FormSubmitHandler };
