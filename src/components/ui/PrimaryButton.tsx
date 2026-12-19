import type { ButtonHTMLAttributes } from "react";

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant: "outlet" | "default";
    content: string;
    contentColor?: string;
    bgColor: string;
}

export const PrimaryButton = ({
    content,
    contentColor,
    bgColor,
    variant: _variant,
    ...buttonProps
}: Props) => (
    <button
        type="button"
        {...buttonProps}
        className={`w-full rounded-2xl border border-title ${bgColor} text-gray-200 flex flex-row justify-center items-center py-4 px-2 my-6 lg:w-auto lg:mx-auto lg:min-w-48 lg:px-8 transition-[color,background-color,border-color,transform] duration-300 ease-out motion-reduce:transition-none enabled:hover:cursor-pointer enabled:hover:bg-border enabled:hover:border-muted enabled:active:scale-[0.98] enabled:active:bg-shert motion-reduce:transform-none disabled:opacity-60 disabled:cursor-wait`}
        style={{ color: contentColor }}
    >
        {content}
    </button>
);
