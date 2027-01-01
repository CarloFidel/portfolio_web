import { Link } from "react-router";
import { MorphIcon } from "morphicons/react";
import { ArrowUpRight } from "lucide";
import { useLanguage } from "../../contexts/language/LanguageContext";
import { LIST_PROJECTS } from "../../constants/data.constants";
import { AudioPlayer } from "../ui/AudioPlayer";

export const WorksList = () => {
    const { messages } = useLanguage();

    return (
        <ul className="project-detail">
            {LIST_PROJECTS.map((project) => (
                <li key={project.id} className="relative isolate overflow-hidden border-b border-border px-4 py-8">
                    {/* El póster de fondo, muy difuminado: solo aporta una nota de color a cada fila */}
                    {/* Solo a la derecha y fundido hacia la izquierda: el título y las pistas quedan sobre negro */}
                    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/2 overflow-hidden mask-y-from-60% mask-l-from-30% lg:w-2/5">
                        <img
                            src={project.img}
                            alt=""
                            loading="lazy"
                            className="h-full w-full scale-105 object-cover opacity-20 blur-[3px]"
                        />
                    </div>
                    <div className="flex items-center gap-4">
                    <div>
                        <h2 className="font-serif text-2xl text-title md:text-3xl">{project.title}</h2>
                        <p className="mt-1 text-sm text-muted">
                            {messages.ui.directedBy}: {project.director === "TBA" ? messages.ui.tba : project.director}
                        </p>
                    </div>
                    <Link
                        to={`/works/${project.id}`}
                        aria-label={project.title}
                        className="group relative order-first w-14 shrink-0 overflow-hidden rounded-md transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(120,120,130,0.35)] md:w-16 lg:order-last lg:ml-auto"
                    >
                        <img
                            src={project.img}
                            alt=""
                            loading="lazy"
                            className="aspect-2/3 w-full object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transform-none"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                            <MorphIcon icon={ArrowUpRight} size={20} strokeWidth={1} />
                        </span>
                    </Link>
                </div>
                    {project.tracks?.map((track) => (
                        <div key={track.src} className="mt-5 max-w-3xl">
                            <AudioPlayer src={track.src} title={track.title} />
                        </div>
                    ))}
                </li>
            ))}
        </ul>
    );
};
