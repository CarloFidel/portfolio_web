import { use, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'

import { MEDIA_PATHS } from '../../constants/assets.constants'
import { PATHS } from '../../constants/paths.constatnts'
import { useLanguage } from '../../contexts/language/LanguageContext'
import { ThemeContext } from '../../contexts/theme/Theme.context'
import { fadeEfectTitle } from '../../config/animation/fadeTitleHero.animation'
import { fadeEfectHero } from '../../config/animation/fade.animation.hero'
import { HeroPlayer } from './HeroPlayer'

const LINK_CLASS = 'inline-block border-b border-current/40 pb-1.5 text-xs uppercase tracking-[0.25em] transition-[letter-spacing] duration-300 hover:tracking-[0.32em] motion-reduce:transition-none'

export const HeroSection = () => {

    const { messages } = useLanguage()
    const [lineSlot, setLineSlot] = useState<HTMLDivElement | null>(null)
    const reduceMotion = useReducedMotion()
    const themeContext = use(ThemeContext)
    const { theme } = themeContext
    const heroImage = MEDIA_PATHS.HERO_IMAGE_PHONE_LIGHT

    // La última palabra del título ("silencio") va en cursiva, en cualquier idioma
    const lastSpace = messages.hero.title.lastIndexOf(' ')

    // En móvil el título entra desde arriba; en el resto, desde la izquierda
    const isMobile = window.matchMedia('(max-width: 767px)').matches
    const titleVariants = isMobile
        ? {
            hidden: { opacity: 0, y: -40 },
            visible: { opacity: 1, y: 0, transition: { duration: 1.8, delay: 0.8, ease: "easeOut" as const } },
        }
        : fadeEfectTitle(1.8, 0.8)


    return (
        <section className='relative flex flex-col items-center pt-18 text-left lg:block lg:h-svh lg:min-h-[600px] lg:max-h-[900px] lg:p-0' id='home'>
            {/* En escritorio es la columna izquierda; en móvil sus hijos se ordenan alrededor de la foto */}
            <div className='contents lg:absolute lg:top-[27%] lg:left-[calc(var(--desktop-gutter)+1.5rem)] lg:z-10 lg:flex lg:w-[min(28vw,400px)] lg:flex-col'>
                <motion.div
                    className='order-1 w-full px-4 lg:px-0'
                    variants={titleVariants}
                    initial={reduceMotion ? false : "hidden"}
                    animate="visible"
                >
                    <h1 className='font-serif text-5xl leading-none text-title md:text-7xl lg:text-[clamp(2.5rem,4vw,3.5rem)]'>
                        {messages.hero.title.slice(0, lastSpace)} <em>{messages.hero.title.slice(lastSpace + 1)}</em>
                    </h1>
                </motion.div>
                <motion.div
                    className='relative z-10 order-3 md:order-6 lg:order-4 -mt-14 md:mt-6 w-full max-w-sm px-4 lg:mt-6 lg:w-[min(26vw,340px)] lg:px-0'
                    // Misma animación que el título y el enlace
                    variants={titleVariants}
                    initial={reduceMotion ? false : "hidden"}
                    animate="visible"
                >
                    <HeroPlayer lineSlot={lineSlot} />
                </motion.div>
                {/* El enlace entra igual que el título */}
                <motion.div
                    className='order-3 mt-6 self-start max-lg:hidden'
                    variants={titleVariants}
                    initial={reduceMotion ? false : "hidden"}
                    animate="visible"
                >
                    <Link to={PATHS.WORKS_PAGE} className={`${LINK_CLASS} text-title`}>
                        {messages.sections.viewAll}
                    </Link>
                </motion.div>
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={theme}
                    variants={fadeEfectHero(0.6, 0.1)}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className='relative order-2 mt-3 aspect-4/3 max-h-[60svh] w-full overflow-hidden mask-t-from-80% mask-b-from-85% mask-l-from-85% mask-r-from-85% md:mask-b-from-70% lg:absolute lg:inset-0 lg:mt-0 lg:aspect-auto lg:max-h-none'
                >
                    <motion.div
                        aria-hidden="true"
                        className="absolute inset-0 bg-cover bg-top origin-top"
                        style={{ backgroundImage: `url(${heroImage})` }}
                        initial={{ scale: 1 }}
                        animate={{ scale: reduceMotion ? 1 : 1.08 }}
                        transition={{ duration: reduceMotion ? 0 : 4, ease: "easeOut" }}
                    />
                </motion.div>
            </AnimatePresence>

            <motion.div
                className='order-4 mt-5 w-full px-4 lg:w-auto lg:px-0 lg:absolute lg:top-[46%] lg:right-[clamp(28px,4.2vw,72px)] lg:z-10 lg:mt-0'
                initial={reduceMotion ? false : { opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : 1.5, ease: "easeOut" }}
            >
                <p className='max-md:hidden font-serif text-2xl leading-none text-foreground lg:text-[clamp(2.5rem,4vw,3.5rem)] lg:text-hero-rose'>
                    {messages.hero.secondLead}<em className='block'>{messages.hero.secondEmphasis}</em>
                </p>
                <Link to={PATHS.CONTACT} className={`${LINK_CLASS} mt-7 text-[#1b080d] max-lg:hidden`}>
                    {messages.nav.contact}
                </Link>
            </motion.div>

            <motion.div
                className='order-5 mt-6 max-md:hidden flex flex-wrap justify-start gap-5 px-4 text-title lg:hidden'
                variants={titleVariants}
                initial={reduceMotion ? false : "hidden"}
                animate="visible"
            >
                <Link to={PATHS.WORKS_PAGE} className={LINK_CLASS}>{messages.sections.viewAll}</Link>
                <Link to={PATHS.CONTACT} className={LINK_CLASS}>{messages.nav.contact}</Link>
            </motion.div>

            {/* La línea que separa la hero de la siguiente sección; la dibuja el reproductor */}
            <div ref={setLineSlot} className='order-6 h-20 w-full lg:absolute lg:inset-x-0 lg:-bottom-14 lg:z-10 lg:h-28' />
        </section>
    )

}
