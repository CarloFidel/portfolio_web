import { Outlet as Pages, useLocation, useNavigate } from "react-router";
import { CustomHeader } from "../components/common/CustomHeader";
import { CustomFooter } from "../components/common/CustomFooter";
import { use, useEffect, useRef } from "react";
import { ThemeContext } from "../contexts/theme/Theme.context";

const RootLayout = () => {

  const location = useLocation();
  const navigate = useNavigate();
  const reloadUrl = useRef(
    (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type === "reload"
      ? window.location.href
      : null
  );

  useEffect(() => {
    if (reloadUrl.current === window.location.href) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      if (location.hash) {
        navigate({ pathname: location.pathname, search: location.search, hash: "" }, { replace: true });
      }
      return;
    }
    reloadUrl.current = null;
    if (!location.hash) return;

    let timeout = 0;
    let cleanup: (() => void) | undefined;
    const frame = window.requestAnimationFrame(() => {
      let id = location.hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        return;
      }
      const target = document.getElementById(id);
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!target) return;
      // Al abrir un enlace con ancla (p. ej. desde el dossier), la página aún crece mientras
      // cargan imágenes: se vuelve a alinear hasta que el visitante toque algo
      if (location.key === "default") {
        const align = () => target.scrollIntoView({ behavior: "instant", block: "start" });
        const observer = new ResizeObserver(align);
        const stop = () => observer.disconnect();
        observer.observe(document.body);
        ["wheel", "touchstart", "pointerdown", "keydown"].forEach((type) =>
          window.addEventListener(type, stop, { once: true, passive: true }));
        timeout = window.setTimeout(stop, 4000);
        cleanup = stop;
        align();
        return;
      }
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
      cleanup?.();
    };
  }, [location.hash, location.pathname, location.search, location.key, navigate]);

  const themeContext = use(ThemeContext)
  const { theme } = themeContext

  return (
    <>
      <header data-theme={theme}>
        <CustomHeader />
      </header>
      <main data-theme={theme} className="w-full min-w-0 bg-background transition-discrete duration-400">
        <Pages />
      </main>
      <footer data-theme={theme} className="w-full min-w-0 bg-background transition-discrete duration-200">
        <CustomFooter />
      </footer>
    </>
  );
};

export default RootLayout;
