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

    const frame = window.requestAnimationFrame(() => {
      let id = location.hash.slice(1);
      try {
        id = decodeURIComponent(id);
      } catch {
        return;
      }
      const target = document.getElementById(id);
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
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
