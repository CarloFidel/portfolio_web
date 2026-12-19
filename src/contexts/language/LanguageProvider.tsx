import { useEffect, useState, type ReactNode } from "react";
import { resolveLanguage, type LanguageCode } from "../../config/lang/lang.config";
import en from "../../locales/en.json";
import es from "../../locales/es.json";
import ca from "../../locales/ca.json";
import { LanguageContext, type Messages } from "./LanguageContext";

const translations: Record<LanguageCode, Messages> = { en, es, ca };
const storageKey = "portfolio-language";

const initialLanguage = (): LanguageCode => {
    if (typeof window === "undefined") return "en";
    let saved: string | null = null;
    try {
        saved = window.localStorage.getItem(storageKey);
    } catch {
        // Storage may be unavailable in private browsing.
    }
    return resolveLanguage(saved, window.navigator.language ?? "");
};

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
    const [language, updateLanguage] = useState<LanguageCode>(initialLanguage);

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    const setLanguage = (next: LanguageCode) => {
        updateLanguage(next);
        try {
            window.localStorage.setItem(storageKey, next);
        } catch {
            // The language still changes for the current session.
        }
    };

    return (
        <LanguageContext value={{ language, setLanguage, messages: translations[language] }}>
            {children}
        </LanguageContext>
    );
};
