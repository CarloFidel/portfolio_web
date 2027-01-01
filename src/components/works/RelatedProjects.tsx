import { POSTERS } from "../../constants/data.constants";
import { useLanguage } from "../../contexts/language/LanguageContext";
import { CustomCard } from "../common/CustomCard";

export const RelatedProjects = ({ currentId }: { currentId: string }) => {
    const { messages } = useLanguage();
    const projects = POSTERS.filter((poster) => poster.id !== currentId);

    return (
        <section className="w-full overflow-hidden py-10 lg:pt-8 mask-x-from-85% motion-reduce:overflow-x-auto" aria-label={messages.sections.moreProjects}>
            {/* La lista va dos veces: al recorrer la mitad, la animación vuelve a empezar sin salto */}
            <div className="flex w-max animate-marquee hover:[animation-play-state:paused] focus-within:[animation-play-state:paused] motion-reduce:animate-none">
                {[false, true].map((isCopy) => (
                    <div key={String(isCopy)} className={`flex ${isCopy ? "motion-reduce:hidden" : ""}`} aria-hidden={isCopy || undefined}>
                        {projects.map((project) => (
                            <div key={project.id} className="mr-6 w-[40vw] shrink-0 md:mr-10 md:w-[max(10rem,15vw)]">
                                <CustomCard id={project.id} title={project.title} url={project.img} size="medium" type="vertical" tabIndex={isCopy ? -1 : undefined} posterOnly />
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </section>
    );
};
