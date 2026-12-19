export const LANG = ["en", "es", "ca"] as const;
export type LanguageCode = typeof LANG[number];

export const isLanguageCode = (value: string): value is LanguageCode =>
    LANG.some((language) => language === value);

export const resolveLanguage = (saved: string | null, browserLanguage: string): LanguageCode => {
    if (saved && isLanguageCode(saved)) return saved;
    const preferred = browserLanguage.toLowerCase().split("-")[0];
    return isLanguageCode(preferred) ? preferred : "en";
};
