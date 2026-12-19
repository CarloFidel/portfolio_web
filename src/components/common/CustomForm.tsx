
import { useLanguage, type Messages } from "../../contexts/language/LanguageContext";
import { PROJECT_CATEGORY_OPTIONS } from "../../constants/projectCategory.constants";
import { PrimaryButton } from "../ui/PrimaryButton";
import { useForm } from "react-hook-form";
import type { ContactFormData } from "../../schema/contact-form.schema";
import { contactFormSchema } from "../../schema/contact-form.schema";
import { zodResolver } from "@hookform/resolvers/zod";

interface Props {
    className?: string;
    submit: (data: ContactFormData) => Promise<unknown>;
    onEdit: () => void;
    isPending: boolean;
}

export const CustomForm = ({ className, submit, onEdit, isPending }: Props) => {


    const { messages } = useLanguage();
    const validationMessage = (message?: string) => {
        const key = message as keyof Messages["validation"] | undefined;
        return key && Object.hasOwn(messages.validation, key)
            ? messages.validation[key]
            : messages.validation.fallback;
    };

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactFormSchema),
        defaultValues: {
            name: "",
            email: "",
            category: "",
            message: "",
        },
    });

    const onSubmit = async (data: ContactFormData) => {
        try {
            await submit(data);
            reset();
        } catch {
            // The mutation state displays the error and keeps the entered values.
        }
    };

    return (
        <form className={className} onSubmit={handleSubmit(onSubmit)} onChange={onEdit} aria-busy={isPending}>
            <fieldset disabled={isPending} className="min-w-0">
                <div className="grid gap-6 md:grid-cols-2">
                    <div className="flex flex-col gap-2">
                        <label htmlFor="name" className="text-small text-muted uppercase tracking-widest">
                            {messages.form.name}
                        </label>
                        <input
                            id="name"
                            type="text"
                            autoComplete="name"
                            {...register("name")}
                            aria-invalid={!!errors.name}
                            aria-describedby={errors.name ? "name-error" : undefined}
                            className="border-b border-border bg-transparent px-0 py-3 text-foreground outline-none transition-colors placeholder:text-gray-500 "
                            placeholder={messages.form.namePlaceholder}
                        />
                        {errors.name && (
                            <p id="name-error" role="alert" className="text-xs text-red-500 mt-1">
                                {validationMessage(errors.name.message)}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="text-small text-muted uppercase tracking-widest">
                            {messages.form.email}
                        </label>
                        <input
                            id="email"
                            type="email"
                            autoComplete="email"
                            {...register("email")}
                            aria-invalid={!!errors.email}
                            aria-describedby={errors.email ? "email-error" : undefined}
                            className="border-b border-border bg-transparent px-0 py-3 text-foreground outline-none transition-colors placeholder:text-gray-500 "
                            placeholder={messages.form.emailPlaceholder}
                        />
                        {errors.email && (
                            <p id="email-error" role="alert" className="text-xs text-red-500 mt-1">
                                {validationMessage(errors.email.message)}
                            </p>
                        )}
                    </div>
                </div>

                <div className="mt-6 flex flex-col gap-2">
                    <label htmlFor="category" className="text-small text-muted uppercase tracking-widest">
                        {messages.form.category}
                    </label>
                    <select
                        id="category"
                        defaultValue=""
                        {...register("category")}
                        aria-invalid={!!errors.category}
                        aria-describedby={errors.category ? "category-error" : undefined}
                        className="border-b border-border bg-transparent px-0 py-3 text-foreground outline-none transition-colors "
                    >
                        <option value="" disabled>
                            {messages.form.categoryPlaceholder}
                        </option>
                        {PROJECT_CATEGORY_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                                {messages.form.categories[option.value]}
                            </option>
                        ))}
                    </select>
                    {errors.category && (
                        <p id="category-error" role="alert" className="text-xs text-red-500 mt-1">
                            {validationMessage(errors.category.message)}
                        </p>
                    )}
                </div>

                <div className="mt-6 flex flex-col gap-2 mb-8">
                    <label htmlFor="message" className="text-small text-muted uppercase tracking-widest">
                        {messages.form.message}
                    </label>
                    <textarea
                        id="message"
                        rows={6}
                        {...register("message")}
                        aria-invalid={!!errors.message}
                        aria-describedby={errors.message ? "message-error" : undefined}
                        className="resize-y border-b border-border bg-transparent px-0 py-3 text-foreground outline-none transition-colors placeholder:text-muted focus:border-accent"
                        placeholder={messages.form.messagePlaceholder}
                    />
                    {errors.message && (
                        <p id="message-error" role="alert" className="text-xs text-red-500 mt-1">
                            {validationMessage(errors.message.message)}
                        </p>
                    )}
                </div>

                <PrimaryButton
                    bgColor="bg-shert/70"
                    type="submit"
                    disabled={isPending}
                    content={isPending ? messages.form.sending : messages.form.send}
                    variant="default"
                    contentColor=""
                />
            </fieldset>
        </form>
    );
};
