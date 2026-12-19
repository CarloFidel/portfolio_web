import type { Messages } from "../contexts/language/LanguageContext";

export const errorMessageMapperContactForm = (status: number): keyof Messages["errors"] => {
    switch (status) {
        case 0: return "connection";
        case 400: return "invalid";
        case 500:
        case 502: return "server";
        default: return "unknown";
    }
};
