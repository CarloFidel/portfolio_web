import { WorkDetailDesktop } from "../components/works/WorkDetailDesktop";
import { useLanguage } from "../contexts/language/LanguageContext";
import { MorphIcon } from "morphicons/react";
import { ArrowLeft } from "lucide";
import { Link, useNavigate, useParams } from "react-router";
import { POSTERS } from "../constants/data.constants";
import { CustomCard } from "../components/common/CustomCard";
import { motion } from 'motion/react'
import { fadeEfectHero } from "../config/animation/fade.animation.hero";
import { VideoPlayer } from "../components/ui/VideoPlayer";
import { AudioPlayer } from "../components/ui/AudioPlayer";
import { RelatedProjects } from "../components/works/RelatedProjects";
import { Fragment, useEffect } from "react";


export const WorkDetail = () => {
  const { messages } = useLanguage();
  const { projectId } = useParams();
  const project = POSTERS.find((poster) => poster.id === projectId);

  const navigate = useNavigate()

  // Al pasar de un proyecto a otro, la ficha se abre desde arriba
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [projectId]);

  if (!project) {
    return (
      <section className="mx-auto min-h-[70vh] max-w-7xl md:max-w-none md:mx-0 md:w-full px-6 pb-24 pt-32 md:px-10 lg:px-[var(--desktop-gutter)]">
        <Link to="/#work" className="inline-flex items-center gap-2 text-sm uppercase text-muted transition-colors hover:text-foreground">
          <MorphIcon icon={ArrowLeft} strokeWidth={1} size={16} /> {messages.ui.back}
        </Link>
        <h1 className="mt-16 font-serif text-5xl text-title">{messages.ui.notFound}</h1>
      </section>
    );
  }

  return (
    // La key reinicia la ficha al cambiar de proyecto: reproductor, animaciones y carrusel
    <Fragment key={project.id}>
    <WorkDetailDesktop project={project} />
    <section className="project-detail flex flex-col justify-center items-center w-full lg:hidden "

    >
      <article className="relative bg-cover w-full h-136 mask-t-from-500" style={{ backgroundImage: `url(${project.img})`, backgroundRepeat: 'none' }}>
        <motion.div
          className="absolute w-full h-full backdrop-blur-md flex justify-center items-center"
          variants={fadeEfectHero(0.8, 0.1)}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <div className="absolute z-50 top-20 left-10 flex flex-row items-center gap-2" onClick={() => navigate(-1)}>
            <MorphIcon icon={ArrowLeft} strokeWidth={1} size={14} color="#6b6b6b" />
            <p
              className="text-sm text-muted leading-2.5 font-light uppercase transition-colors duration-200 hover:text-foreground">
              {messages.ui.backShort}
            </p>
          </div>

          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "tween", duration: 1, delay: 0.8 }}
          >
            <CustomCard
              id={project.id}
              title={project.title}
              url={project.img}
              size="medium"
              type="vertical"
              border
            />
          </motion.div>

        </motion.div>
      </article>
      <article className="w-full px-8 py-12 md:px-10 lg:px-[var(--desktop-gutter)]">
        <div className="mx-auto max-w-7xl md:max-w-none md:mx-0 md:w-full">
          <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
            <h1 className="font-serif text-4xl text-title md:text-7xl lg:text-[length:var(--desktop-heading-size)]">
              {project.title}
            </h1>
            <div className="flex flex-col items-start">
              <p className="text-sm font-serif tracking-wider text-muted">
                {messages.ui.director} <span className="ml-2 text-foreground">{project.director === "TBA" ? messages.ui.tba : project.director}</span>
              </p>
              <p>
                {project.duration}
              </p>

            </div>
          </div>
          <h2 className="mt-8 border-b border-border pb-4 font-serif text-2xl lg:text-xl text-title">
            {messages.ui.description}
          </h2>
          <p className="mt-6 max-w-4xl text-lg leading-relaxed text-foreground">
            {messages.projects[project.id]?.detail ?? project.largeDescription}
          </p>
          {project.videoUrl && (
              <div className="mt-8 max-w-[420px]">
                  <VideoPlayer videoUrl={project.videoUrl} posterUrl={project.videoPosterUrl ?? project.img} autoPlay={false} />
              </div>
          )}
          {project.tracks?.map((track) => (
            <div key={track.src} className="mt-8 max-w-4xl">
              <AudioPlayer src={track.src} title={track.title} />
            </div>
          ))}
        </div>
      </article>
    </section>
    <div className="project-detail">
      <RelatedProjects currentId={project.id} />
    </div>
    </Fragment>
  );

}