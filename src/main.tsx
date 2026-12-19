import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import { router } from "./router/Router";
import { ThemeProvider } from "./contexts/theme/Theme.provider";
import { LanguageProvider } from "./contexts/language/LanguageProvider";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
if (navigation?.type === "reload" && "scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
  window.addEventListener("load", () => {
    window.requestAnimationFrame(() => { window.history.scrollRestoration = "auto"; });
  }, { once: true });
}

const queryClient = new QueryClient()

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LanguageProvider>
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <RouterProvider router={router} />
        </QueryClientProvider>
      </ThemeProvider>
    </LanguageProvider>
  </StrictMode>,
);
