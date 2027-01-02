import { useLanguage } from "../../contexts/language/LanguageContext"
import { POSTERS, type PosterTitle } from "../../constants/data.constants"
import { VideoPlayer } from "../ui/VideoPlayer"

interface Props {

    section: "scoring" | "orchestral"
    videoUrl: string
    posterUrl: string
    workTitle: PosterTitle
}



export const VideoSection = ({ section, videoUrl, posterUrl, workTitle }: Props) => {

    const { messages } = useLanguage()
    const poster = POSTERS.find((poster) => poster.title === workTitle)
    const url = poster?.img
    const title = poster?.title

    return (
        <section id={section === "orchestral" ? "orchestra" : undefined} className={`scroll-mt-24 w-full px-4 md:px-0 lg:px-(--desktop-gutter) ${section === "scoring" ? "mt-20 md:mt-28" : "mt-8"}`}>
            <h2 className='font-serif text-3xl md:text-7xl lg:text-(length:--desktop-heading-size) text-title'>
                {messages.video[section].title.toUpperCase()}
            </h2>
            <p className="mt-1 text-xs text-muted md:text-sm">
                {messages.video[section].subtitle}
            </p>
            <figure className="relative w-full mt-2 mx-auto flex flex-col justify-center lg:max-w-[calc(80svh*16/9)]">
                <VideoPlayer videoUrl={videoUrl} posterUrl={posterUrl} />
                <figcaption className="mt-3 text-sm text-muted w-full text-center">
                    {section === "scoring" && messages.video.scoring.caption}
                    <span className="block text-center text-muted text-[11px] mt-2"> {messages.video.credit}</span>
                </figcaption>
                <div className="absolute top-2 right-2 w-fit  opacity-80 rounded-2xl backdrop-blur-2xl ">
                    <img
                        src={url}
                        title={title}
                        alt={title ?? ""}
                        className=" block w-15 h-full object-contain rounded-2xl shadow-2xl
                        transition-transform duration-700
                         group-hover:scale-105"

                    />

                </div>
            </figure>

        </section>)
}
