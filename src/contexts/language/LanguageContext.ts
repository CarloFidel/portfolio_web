import { createContext, use } from "react";
import type { LanguageCode } from "../../config/lang/lang.config";
import type en from "../../locales/en.json";

export type Messages = Omit<typeof en, "projects"> & {
    projects: Record<string, { description: string; detail: string; alt: string }>;
};

interface LanguageContextValue {
    language: LanguageCode;
    setLanguage: (language: LanguageCode) => void;
    messages: Messages;
}

export const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const useLanguage = () => {
    const context = use(LanguageContext);
    if (!context) throw new Error("useLanguage must be used within LanguageProvider");
    return context;
};
