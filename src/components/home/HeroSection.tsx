import { use } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

import { MEDIA_PATHS } from '../../constants/assets.constants'
import { useLanguage } from '../../contexts/language/LanguageContext'
import { ThemeContext } from '../../contexts/theme/Theme.context'
import { fadeEfectTitle } from '../../config/animation/fadeTitleHero.animation'
import { fadeEfectHero } from '../../config/animation/fade.animation.hero'

export const HeroSection = () => {

    const { messages } = useLanguage()
    const reduceMotion = useReducedMotion()
    const themeContext = use(ThemeContext)
    const { theme } = themeContext
    const heroImage = theme === 'dark'
        ? MEDIA_PATHS.HERO_IMAGE_PHONE
        : MEDIA_PATHS.HERO_IMAGE_PHONE_LIGHT


    return (
        <section className='md:flex flex-col-reverse lg:relative' id='home'>
            <motion.div className='pt-18 md:pt-0 lg:relative'
                variants={fadeEfectTitle(1.8, 0.8)}
                initial="hidden"
                animate="visible"
                exit="exit"

            >
                <h1 className='font-serif text-5xl lg:absolute lg:bottom-100 left-8 lg:left-[var(--desktop-gutter)] lg:max-w-1/3 text-center text-title md:text-7xl lg:text-[clamp(4rem,5.2vw,5.25rem)] leading-none'>{messages.hero.title}</h1>

            </motion.div>
            <AnimatePresence mode="wait">
                <motion.div
                    key={theme}
                    variants={fadeEfectHero(0.5, 0.1)}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className='relative overflow-hidden md:hidden pb-2 font-extralight w-full aspect-video mask-l-from-34 mask-b-from-54 mask-r-from-34 mask-t-from-50 flex justify-center items-end'
                >
                    <motion.div
                        aria-hidden="true"
                        className="absolute inset-0 bg-cover origin-center"
                        style={{ backgroundImage: `url(${heroImage})` }}
                        initial={{ scale: 1 }}
                        animate={{ scale: reduceMotion ? 1 : 1.16 }}
                        transition={{ duration: reduceMotion ? 0 : 4, ease: "easeOut" }}
                    />
                    <p className="relative text-gray-200">
                        {messages.hero.role}
                    </p>
                </motion.div>
            </AnimatePresence>
            <motion.div
                key={theme}
                variants={fadeEfectHero(0.6, 0.1)}
                initial="hidden"
                animate="visible"
                exit="exit"
                className='relative overflow-hidden hidden w-full aspect-video md:block md:mask-b-from-80 md:mask-t-from-80 md:mask-r-from-65 md:mask-l-from-65 lg:mask-l-to-700 lg:mask-r-to-2000 lg:mask-t-from-50% lg:mask-b-from-70%'
            >
                <motion.div
                    aria-hidden="true"
                    className="absolute inset-0 bg-cover origin-center"
                    style={{ backgroundImage: `url(${heroImage})` }}
                    initial={{ scale: 1 }}
                    animate={{ scale: reduceMotion ? 1 : 1.16 }}
                    transition={{ duration: reduceMotion ? 0 : 4, ease: "easeOut" }}
                />
            </motion.div>

            <motion.p
                className="hidden lg:block absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm font-extralight text-foreground"
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0 : 0.8, delay: reduceMotion ? 0 : 0.6, ease: "easeOut" }}
            >
                {messages.hero.role}
            </motion.p>

            <motion.p
                className="hidden lg:block absolute right-[clamp(16px,2vw,48px)] bottom-[clamp(120px,18vw,340px)] lg:max-w-1/3 text-center text-hero-rose font-serif lg:text-[clamp(4rem,5.2vw,5.25rem)] leading-none"
                initial={reduceMotion ? false : "hidden"}
                animate="visible"
                variants={{
                    hidden: { opacity: 0, x: 18 },
                    visible: {
                        opacity: 1,
                        x: 0,
                        transition: { duration: 0.9, delay: 1.5, ease: "easeOut" },
                    },
                }}
            >
                {messages.hero.secondLead}<em>{messages.hero.secondEmphasis}</em>
            </motion.p>

        </section>
    )

}