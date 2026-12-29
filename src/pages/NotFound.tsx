import { MorphIcon } from "morphicons/react";
import { ArrowLeft } from "lucide";
import { Link } from "react-router";
import { PATHS } from "../constants/paths.constatnts";
import { useLanguage } from "../contexts/language/LanguageContext";

const NotFound = () => {
  const { messages } = useLanguage();

  return (
    <section className="flex min-h-screen w-full flex-col items-start justify-center px-6 pb-24 pt-32 md:px-10 lg:px-[var(--desktop-gutter)]">
      <p className="text-sm tracking-wider text-muted">404</p>
      <h1 className="mt-4 font-serif text-4xl text-title md:text-6xl">{messages.ui.pageNotFound}</h1>
      <Link
        to={PATHS.HOME}
        className="mt-10 inline-flex items-center gap-2 text-sm uppercase text-muted transition-colors hover:text-foreground"
      >
        <MorphIcon icon={ArrowLeft} strokeWidth={1} size={16} aria-hidden="true" /> {messages.ui.backHome}
      </Link>
    </section>
  );
};

export default NotFound;
