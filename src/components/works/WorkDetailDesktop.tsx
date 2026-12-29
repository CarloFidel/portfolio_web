import { MorphIcon } from "morphicons/react";
import { ArrowLeft } from "lucide";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router";
import { PATHS } from "../../constants/paths.constatnts";
import { useLanguage } from "../../contexts/language/LanguageContext";
import type { Poster } from "../../types/poster.interface";
import { VideoPlayer } from "../ui/VideoPlayer";
import { AudioPlayer } from "../ui/AudioPlayer";

const categoryKeys = {
    "Original Score": "original",
    "Original Score & Sound Design": "soundDesign",
    "Orchestral Score": "orchestral",
    "Score & Ambient Textures": "ambient",
    "Chamber Score": "chamber",
} as const;

export const WorkDetailDesktop = ({ project }: { project: Poster }) => {
    const { messages } = useLanguage();
    const reduceMotion = useReducedMotion();
    const categoryKey = categoryKeys[project.categories as keyof typeof categoryKeys];
    const category = categoryKey ? messages.scoreCategories[categoryKey] : project.categories;
    const copy = messages.projects[project.id];

    return (
        <section className="project-detail relative hidden overflow-hidden px-(--desktop-gutter) pb-8 pt-20 lg:block" aria-labelledby="desktop-project-title">
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                <img
                    src={project.img}
                    alt=""
                    className="absolute -right-[8%] -top-[12%] h-[80%] w-3/4 object-cover opacity-50 blur-lg"
                    style={{
                        maskImage: "linear-gradient(to right, transparent 0%, black 30%), linear-gradient(to bottom, black 60%, transparent 100%)",
                        maskComposite: "intersect",
                        WebkitMaskImage: "linear-gradient(to right, transparent 0%, black 30%), linear-gradient(to bottom, black 60%, transparent 100%)",
                        WebkitMaskComposite: "source-in",
                    }}
                />
                <div className="absolute inset-0 bg-linear-to-b from-transparent via-background/40 to-background" />
            </div>

            <div className="relative">
                <Link
                    to={PATHS.WORKS_PAGE}
                    className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
                >
                    <MorphIcon icon={ArrowLeft} strokeWidth={1} size={17} aria-hidden="true" /> {messages.ui.backToGallery}
                </Link>

                <div className="mt-5 grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-[clamp(48px,7vw,144px)]">
                    <motion.figure
                        className="w-full max-w-110"
                        initial={reduceMotion ? false : { opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: reduceMotion ? 0 : 0.8, ease: "easeOut" }}
                    >
                        <img
                            src={project.img}
                            alt={copy?.alt ?? project.title}
                            className="aspect-2/3 w-full rounded-lg object-cover shadow-2xl shadow-black/30"
                        />
                    </motion.figure>

                    <div className="pt-2">
                        <motion.h1
                            id="desktop-project-title"
                            className="font-serif text-[clamp(4rem,5.5vw,7rem)] leading-none text-title"
                            initial={reduceMotion ? false : { opacity: 0, x: 15 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.12, ease: "easeOut" }}
                        >
                            {project.title}
                        </motion.h1>

                        <motion.div
                            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.25, ease: "easeOut" }}
                        >
                            <p className="mt-4 text-sm uppercase tracking-widest text-muted">{category}</p>
                            <dl className="mt-10 grid grid-cols-2 gap-6 border-y border-border py-5">
                                <div>
                                    <dt className="text-xs uppercase tracking-widest text-muted">{messages.ui.year}</dt>
                                    <dd className="mt-2 text-foreground">{project.year}</dd>
                                </div>
                                <div>
                                    <dt className="text-xs uppercase tracking-widest text-muted">{messages.ui.director}</dt>
                                    <dd className="mt-2 text-foreground">{project.director === "TBA" ? messages.ui.tba : project.director}</dd>
                                </div>
                            </dl>

                            <h2 className="mt-9 font-serif text-2xl text-title">{messages.ui.description}</h2>
                            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-foreground">
                                {copy?.detail ?? project.largeDescription}
                            </p>
                            {project.videoUrl && (
                                <div className="mt-8 max-w-[420px]">
                                    <VideoPlayer videoUrl={project.videoUrl} posterUrl={project.videoPosterUrl ?? project.img} autoPlay={false} />
                                </div>
                            )}
                            {project.tracks?.map((track) => (
                                <div key={track.src} className="mt-8 max-w-2xl">
                                    <AudioPlayer src={track.src} title={track.title} />
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
};
