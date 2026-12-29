import { Link } from "react-router";
import { motion, useReducedMotion } from "motion/react";
import { MorphIcon } from "morphicons/react";
import { ArrowLeft } from "lucide";
import { CustomCard } from "../components/common/CustomCard";
import { POSTERS } from "../constants/data.constants";
import { PATHS } from "../constants/paths.constatnts";
import { useLanguage } from "../contexts/language/LanguageContext";

const Works = () => {
  const { messages } = useLanguage();
  const reduceMotion = useReducedMotion();

  return (
    <section className="min-h-screen w-full px-6 pb-16 pt-24 md:px-10 lg:px-[var(--desktop-gutter)] lg:pb-24 lg:pt-32" aria-labelledby="gallery-title">
      <Link
        to={PATHS.WORK}
        className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
      >
        <MorphIcon icon={ArrowLeft} strokeWidth={1} size={16} aria-hidden="true" /> {messages.ui.back}
      </Link>
      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-3 border-b border-border pb-5">
        <h1 id="gallery-title" className="font-serif text-3xl text-title md:text-5xl lg:text-[length:var(--desktop-heading-size)]">
          {messages.sections.gallery.toUpperCase()}
        </h1>
        <p className="text-sm font-extralight text-muted">
          {POSTERS.length} {messages.sections.projects}
        </p>
      </div>
      <ul className="mt-8 grid grid-cols-2 justify-items-center gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4 lg:gap-10">
        {POSTERS.map((project, index) => (
          <motion.li
            key={project.id}
            className="w-full max-w-2xs"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : Math.min(index * 0.06, 0.3), ease: "easeOut" }}
          >
            <CustomCard
              id={project.id}
              title={project.title}
              url={project.img}
              size="medium"
              type="vertical"
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default Works;
