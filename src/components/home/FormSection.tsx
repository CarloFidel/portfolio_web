import { useLanguage } from "../../contexts/language/LanguageContext";
import { useSendForm } from "../../hooks/useSendForm";
import { CustomForm } from "../common/CustomForm";
import { Loader } from "../ui/Loader";
import { Toast } from "../ui/Toast";

export const FormSection = () => {
    const { messages } = useLanguage();
    const { submit, reset, isPending, isSuccess, isError, errorMessage } = useSendForm();

    return (
        <section className="scroll-mt-20 flex flex-col gap-4 px-6 md:px-10 lg:px-[var(--desktop-gutter)] w-full justify-center items-center mt-12" id="contact">
            <div className="text-center">
                <h2 className="font-serif text-3xl md:text-7xl lg:text-[length:var(--desktop-heading-size)] text-title">
                    {messages.sections.contact.toUpperCase()}
                </h2>
                <p className="mt-1 text-xs text-muted md:text-sm">{messages.sections.contactSubtitle}</p>
            </div>
            <CustomForm
                className="w-full lg:max-w-3xl"
                submit={submit}
                onEdit={() => { if (isSuccess || isError) reset(); }}
                isPending={isPending}
            />
            {isPending && <div role="status" aria-label={messages.form.sending}><Loader /></div>}
            <Toast open={isSuccess} message={messages.form.success} closeLabel={messages.ui.close} onClose={reset} />
            <Toast variant="error" open={isError} message={errorMessage ?? ""} closeLabel={messages.ui.close} onClose={reset} />
        </section>
    );
};
