import { useLanguage } from "../../contexts/language/LanguageContext"
import useEmblaCarousel from 'embla-carousel-react'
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

                            <div key={film.id} className="flex flex-[0_0_36%] shrink-0 justify-center px-3">
                                <CustomCard id={film.id} title={film.title} url={film.img} size='large' type="vertical" />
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
