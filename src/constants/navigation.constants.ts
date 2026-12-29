import { PATHS } from "./paths.constatnts";

export const NAV_LINKS = [
  { key: "about", href: PATHS.ABOUT },
  { key: "work", href: PATHS.WORKS_PAGE },
  { key: "dossier", href: PATHS.DOSSIER, download: "Carlo-Fidel-dossier.pdf" },
  { key: "contact", href: PATHS.CONTACT },
  { key: "songs", href: PATHS.SONGS },
] as const;
