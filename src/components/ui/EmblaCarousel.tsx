import { useLanguage } from "../../contexts/language/LanguageContext"
import useEmblaCarousel from 'embla-carousel-react'
import { Link } from 'react-router'
import { CustomCard } from '../common/CustomCard'
import { SELECTED_WORKS } from '../../constants/data.constants'
import { MorphIcon } from "morphicons/react";
import { ChevronRight } from "lucide";

export function EmblaCarousel() {
    const { messages } = useLanguage()
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })

    const goToPrev = () => emblaApi?.scrollPrev()
    const goToNext = () => emblaApi?.scrollNext()



    return (
        <div className="flex flex-col embla items-center lg:w-full" >
            <div className="overflow-hidden lg:w-full" ref={emblaRef}>
                <div className="flex touch-pan-y pich-zoom py-8">
                    {
                        SELECTED_WORKS.map((film) => (

                            <div key={film.id} className="group relative flex mr-12 flex-[0_0_55%] gap-12 border border-border rounded-2xl p-4 shrink-0 transition-shadow duration-300 hover:shadow-[0_8px_24px_rgba(120,120,130,0.15)]">
                                <CustomCard id={film.id} title={film.title} url={film.img} description={film.description} size='large' type="vertical" />
                                <div className="flex flex-col gap-4 items-center justify-center">
                                    <h2 className="text-3xl lg:text-2xl font-serif tet-satrt w-full text-title">{film.title}</h2>
                                    <p className="text-foreground max-w-2xs">{messages.projects[film.id]?.detail ?? film.largeDescription}</p>
                                    <p className="text-left w-full">{messages.ui.directedBy} {film.director === "TBA" ? messages.ui.tba : film.director}</p>
                                </div>
                                {/* Enlace que cubre toda la tarjeta; el teclado usa el de la imagen, para no repetirlo */}
                                <Link to={`/works/${film.id}`} className="absolute inset-0 z-10 rounded-2xl" tabIndex={-1} aria-hidden="true" />
                            </div>

                        ))
                    }
                </div>
            </div>

            <div className="flex w-full justify-center gap-3 pb-4">
                {[
                    { label: messages.ui.previous, action: goToPrev, previous: true },
                    { label: messages.ui.next, action: goToNext, previous: false },
                ].map(({ label, action, previous }) => (
                    <button
                        key={label}
                        type="button"
                        aria-label={label}
                        onClick={action}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-muted text-muted transition-[color,background-color,border-color,transform] duration-300 ease-out hover:cursor-pointer hover:border-foreground hover:bg-border hover:text-foreground active:scale-[0.98] active:bg-shert focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground motion-reduce:transform-none motion-reduce:transition-none"
                    >
                        <MorphIcon icon={ChevronRight} size={18} strokeWidth={1} className={previous ? "rotate-180" : undefined} aria-hidden="true" />
                    </button>
                ))}
            </div>
        </div>
    )
}
