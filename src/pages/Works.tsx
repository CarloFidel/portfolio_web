import { useSearchParams } from "react-router";
import { motion, useReducedMotion } from "motion/react";
import { MorphIcon } from "morphicons/react";
import { LayoutGrid, List } from "lucide";
import { CustomCard } from "../components/common/CustomCard";
import { BackButton } from "../components/ui/BackButton";
import { WorksList } from "../components/works/WorksList";
import { POSTERS } from "../constants/data.constants";
import { PATHS } from "../constants/paths.constatnts";
import { useLanguage } from "../contexts/language/LanguageContext";

const VIEW_KEY = "works-view";

const Works = () => {
  const { messages } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [params, setParams] = useSearchParams();
  // La URL manda; sin ella se recupera la última vista, para que "volver" desde una ficha la conserve
  const view = (params.get("view") ?? sessionStorage.getItem(VIEW_KEY)) === "list" ? "list" : "grid";

  const changeView = (next: "grid" | "list") => {
    sessionStorage.setItem(VIEW_KEY, next);
    setParams({ view: next }, { replace: true });
  };

  return (
    <section className="min-h-screen w-full px-6 pb-16 pt-24 md:px-10 lg:px-[var(--desktop-gutter)] lg:pb-24 lg:pt-32" aria-labelledby="gallery-title">
      <BackButton to={PATHS.WORK} label={messages.ui.back} />
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
        <h1 id="gallery-title" className="font-serif text-3xl text-title md:text-5xl lg:text-[length:var(--desktop-heading-size)]">
          {messages.sections.gallery.toUpperCase()}
        </h1>
        {/* Un solo botón: el icono muestra la vista a la que cambia, como el sol y la luna del header */}
        <button
          type="button"
          onClick={() => changeView(view === "grid" ? "list" : "grid")}
          aria-label={view === "grid" ? messages.ui.listView : messages.ui.gridView}
          title={view === "grid" ? messages.ui.listView : messages.ui.gridView}
          className="ml-auto flex size-9 cursor-pointer items-center justify-center rounded-full border border-muted text-title transition-opacity hover:opacity-70"
        >
          <MorphIcon icon={view === "grid" ? List : LayoutGrid} spring="smooth" reducedMotion="user" size={18} strokeWidth={1} />
        </button>
      </div>
      {view === "list" ? (
        <WorksList />
      ) : (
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
                posterOnly
              />
            </motion.li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default Works;
