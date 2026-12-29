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
        className={`mx-auto my-6 flex w-full items-center justify-center rounded-full border border-title/40 ${bgColor} px-10 py-2.5 font-serif text-md tracking-[0.2em] uppercase text-title transition-[color,background-color,border-color,box-shadow,letter-spacing,transform] duration-300 ease-out lg:w-auto lg:min-w-60 enabled:hover:cursor-pointer enabled:hover:border-gray-800 enabled:hover:bg-blue-400/20 enabled:hover:text-gray-300 enabled:hover:tracking-[0.26em] enabled:hover:shadow-lg enabled:active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-title disabled:cursor-wait disabled:opacity-60 motion-reduce:transform-none motion-reduce:transition-none`}
        style={{ color: contentColor }}
    >
        {content}
    </button>
);
