import { use, useEffect, useState } from "react";
import { Link } from "react-router";
import { MorphIcon, } from "morphicons/react";
import { Globe, Map, Menu, Moon, Sun, X } from "lucide"; // data, not components
import { MobileMenu } from "../ui/MobileMenu";
import { NAV_LINKS } from "../../constants/navigation.constants";
import { MEDIA_PATHS } from "../../constants/assets.constants";
import { ThemeContext } from "../../contexts/theme/Theme.context";
import { LANG } from "../../config/lang/lang.config";
import { useLanguage } from "../../contexts/language/LanguageContext";
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { headerTransY } from "../../config/animation/headerTransY.animation";
import { langTags } from "../../config/animation/langTgas.animation";


export const CustomHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langSwitchActive, setlangSwitchActive] = useState(false);

  const [isScrolling, setIsScrolling] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let scrollEnd: number | undefined;
    const onScroll = () => {
      setHasScrolled(true);
      setIsScrolling(true);
      window.clearTimeout(scrollEnd);
      scrollEnd = window.setTimeout(() => setIsScrolling(false), 50);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(scrollEnd);
    };
  }, []);

  const { language, setLanguage, messages } = useLanguage();
  const navLinks = NAV_LINKS.map((link) => ({
    href: link.href,
    label: messages.nav[link.key],
    download: "download" in link ? link.download : undefined,
  }));

  const themeContext = use(ThemeContext)
  const { theme, setTheme } = themeContext

  const toggleTheme = () => {
    setTheme?.(theme === "dark" ? "light" : "dark");
  };

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 text-foreground backdrop-blur-md"
      variants={{
        ...headerTransY(0.8, 0.4),
        scrollHidden: { y: "-100%", opacity: 0, transition: { duration: reduceMotion ? 0 : 0.5, ease: "easeInOut" } },
        scrollVisible: { y: 0, translateY: 0, opacity: 1, transition: { duration: reduceMotion ? 0 : 0.5, ease: "easeInOut" } },
      }}
      initial={reduceMotion ? false : "hidden"}
      animate={isScrolling && !focusWithin ? "scrollHidden" : hasScrolled ? "scrollVisible" : "visible"}
      style={{ pointerEvents: isScrolling && !focusWithin ? "none" : "auto" }}
      onFocusCapture={(event) => setFocusWithin(event.target.matches(":focus-visible"))}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false);
      }}
      exit="exit"

    >
      <div className="max-w-8xl mx-auto md:max-w-none md:mx-0 md:w-full px-6 md:px-10 lg:px-[var(--desktop-gutter)] h-16 flex items-center justify-between">
        <a
          href="/"
          className="flex items-center font-serif text-title leading-0.5 tracking-tight"
        >
          {
            theme === 'dark' ? (
              <img src={MEDIA_PATHS.LOGO_BG_BLACK} alt="Carlo Fidel logo" className="w-15 aspect-square object-contain" />
            ) : (
              // El logo se usa como máscara para pintarlo del mismo color que el nombre
              <span
                role="img"
                aria-label="Carlo Fidel logo"
                className="w-9.5 ml-2.5 aspect-square bg-title mask-contain mask-center mask-no-repeat"
                style={{ maskImage: `url(${MEDIA_PATHS.LOGO_BG_WHITE})` }}
              />
            )
          }
          <h2 className={`hidden md:block text-3xl text-title ${theme === 'light' ? 'ml-3' : ''}`}>
            Carlo Fidel
          </h2>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => {
            const className = "text-sm text-title leading-2.5 font-light uppercase transition-opacity duration-200 hover:opacity-70";
            // Los archivos se descargan con un <a> normal: el router no debe interceptarlos
            return link.download ? (
              <a key={link.href} href={link.href} download={link.download} className={className}>
                {link.label}
              </a>
            ) : (
              <Link key={link.href} to={link.href} className={className}>
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile hamburger */}
        <div className="flex items-center gap-4 text-title">
          <div className="relative flex flex-col justify-start items-start backdrop-blur-2xl lg:backdrop-blur-none">
            <button
              type="button"
              aria-label={messages.ui.language}
              aria-expanded={langSwitchActive}
              onClick={() => setlangSwitchActive((open) => !open)}
              className="cursor-pointer"
            >
              <MorphIcon
                icon={langSwitchActive ? Map : Globe}
                size={16} spring={"smooth"}
                strokeWidth={theme === 'dark' ? 1 : 1.5}
                color="currentColor"
              />
            </button>
            <div className="absolute top-5">
              <AnimatePresence>
                {langSwitchActive && LANG.filter((code) => code !== language).map((code, index) => (
                  <motion.button
                    type="button"
                    key={code}
                    variants={langTags(0.3, index * 0.05)}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    lang={code}
                    className="block font-light cursor-pointer text-[12px] mt-1 whitespace-nowrap"
                    onClick={() => { setLanguage(code); setlangSwitchActive(false); }}
                  >
                    {code.toUpperCase()}
                  </motion.button>
                ))}
              </AnimatePresence>
            </div>
          </div>
          <MorphIcon
            icon={theme === 'dark' ? Sun : Moon}
            size={18} spring={"smooth"}
            strokeWidth={theme === 'dark' ? 1 : 1.5}
            color="currentColor"
            onClick={toggleTheme}
            className="cursor-pointer"

          />
          <button
            className="md:hidden flex flex-col gap-1.5 p-1 cursor-pointer"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={messages.ui.menu}
          >
            <MorphIcon
              icon={menuOpen ? X : Menu}
              size={25} spring={"bouncy"}
              color="currentColor"
              strokeWidth={theme === 'dark' ? 1 : 1.5}
            />
          </button>

        </div>
      </div>

      {/* Mobile menu */}
      <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} NAV_LINKS={navLinks} />
    </motion.div>
  );
};
