import { useLanguage } from "../contexts/language/LanguageContext";
import { useMutationContactForm } from "./useMutationContactForm";
import { getAxiosError } from "../service/getAxiosError";
import { errorMessageMapperContactForm } from "../utility/error.message.mapper";

export const useSendForm = () => {
    const { messages } = useLanguage();
    const mutation = useMutationContactForm();

    return {
        submit: mutation.mutateAsync,
        reset: mutation.reset,
        isPending: mutation.isPending,
        isSuccess: mutation.isSuccess,
        isError: mutation.isError,
        errorMessage: mutation.isError
            ? messages.errors[errorMessageMapperContactForm(getAxiosError(mutation.error))]
            : "",
    };
};
