import { motion, useReducedMotion } from "motion/react";
import { MEDIA_PATHS } from "../../constants/assets.constants";
import { useLanguage } from "../../contexts/language/LanguageContext";

export const AboutSection = () => {
    const { messages } = useLanguage();
    const reduceMotion = useReducedMotion();
    // Cada bloque aparece al llegar a él, subiendo desde abajo
    const reveal = (from: { y: number }, delay = 0) => ({
        initial: reduceMotion ? false : { opacity: 0, ...from },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },
        transition: { duration: 1.2, delay, ease: "easeOut" as const },
    });

    return (
        <section id="about" className='w-full justify-center items-center pt-2 flex flex-col gap-6 px-4 lg:px-(--desktop-gutter) mt-12'>
            <div className='flex flex-col border-b border-border pb-4 justify-center items-center w-full'>
                <h2 className='font-serif text-3xl md:text-7xl lg:text-(length:--desktop-heading-size) text-title w-full text-center'>
                    {messages.sections.about.toUpperCase()}
                </h2>
                <p className="mt-1 text-center text-xs text-muted md:text-sm">{messages.sections.aboutSubtitle}</p>
            </div>

            {/* La foto a la derecha, fundida con el fondo hacia el texto */}
            <div className='grid w-full gap-8 lg:grid-cols-[1fr_minmax(0,35rem)] lg:items-center lg:gap-12'>
                <motion.img
                    {...reveal({ y: 30 })}
                    src={MEDIA_PATHS.ABOUT_IMAGE}
                    alt="Carlo Fidel"
                    loading="lazy"
                    className='w-full max-w-md justify-self-center aspect-3/4 object-cover object-center max-lg:[mask-image:linear-gradient(to_bottom,transparent,black_18%,black_80%,transparent),linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] max-lg:[mask-composite:intersect] lg:order-2 lg:max-w-none lg:justify-self-end lg:[mask-image:linear-gradient(to_right,transparent_3%,rgb(0_0_0/0.06)_15%,rgb(0_0_0/0.22)_30%,rgb(0_0_0/0.5)_50%,rgb(0_0_0/0.8)_70%,black_86%,rgb(0_0_0/0.7)_94%,transparent_100%),linear-gradient(to_bottom,transparent,rgb(0_0_0/0.7)_5%,black_12%,black_86%,rgb(0_0_0/0.7)_94%,transparent)] lg:[mask-composite:intersect] lg:[clip-path:inset(0_0_0_4px)]'
                />

                <div className='flex max-w-2xl flex-col gap-6 justify-self-center lg:justify-self-start'>
                    <motion.p {...reveal({ y: 30 }, 0.2)} className='font-serif text-2xl italic leading-normal text-title/90 lg:text-3xl'>
                        {messages.about.p1}
                    </motion.p>

                    <motion.div {...reveal({ y: 30 }, 0.3)} className='border-y border-border py-6'>
                        <p className='text-xs uppercase tracking-[0.25em] text-muted'>{messages.about.degreeLabel}</p>
                        <h3 className='mt-3 font-serif text-4xl leading-tight text-title lg:text-5xl'>{messages.about.degreeTitle}</h3>
                        <p className='mt-2 text-sm text-title/80 md:text-base'>{messages.about.degreeSchool}</p>
                    </motion.div>

                    <motion.div {...reveal({ y: 30 }, 0.4)} className='grid gap-4 text-sm font-light leading-relaxed text-title/60 md:grid-cols-2 md:gap-8'>
                        <p>{messages.about.p2}</p>
                        <p>{messages.about.p3}</p>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
