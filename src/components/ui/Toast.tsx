import { useEffect, useEffectEvent } from "react";
import { MorphIcon } from "morphicons/react";
import { Check, TriangleAlert, X } from "lucide";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const DURATION_MS = 5000;

interface Props {
    open: boolean;
    message: string;
    closeLabel: string;
    variant?: "success" | "error";
    onClose: () => void;
}

export const Toast = ({ open, message, closeLabel, variant = "success", onClose }: Props) => {
    const isError = variant === "error";
    const reducedMotion = useReducedMotion();
    const close = useEffectEvent(onClose);

    useEffect(() => {
        // La alerta de error no se cierra sola, para que dé tiempo a leerla
        if (!open || isError) return;
        const timer = setTimeout(close, DURATION_MS);
        return () => clearTimeout(timer);
    }, [open, isError]);

    return (
        // El contenedor está siempre montado para que los lectores de pantalla anuncien el mensaje
        <div role={isError ? "alert" : "status"} className="pointer-events-none fixed inset-x-4 bottom-4 z-50 flex justify-center md:inset-x-auto md:right-6 md:bottom-6">
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: reducedMotion ? 0 : 16 }}
                        className={`pointer-events-auto flex max-w-sm items-center gap-3 rounded-2xl border px-4 py-3 text-sm shadow-lg ${isError ? "border-red-500 bg-background text-red-500" : "border-transparent bg-[color-mix(in_oklab,var(--color-title),white_55%)] text-background light:border-title/30 light:bg-white light:text-title"}`}
                    >
                        <MorphIcon icon={isError ? TriangleAlert : Check} size={18} strokeWidth={1} className="shrink-0" />
                        <p>{message}</p>
                        <button type="button" onClick={onClose} aria-label={closeLabel} className="shrink-0 cursor-pointer p-1 transition-opacity hover:opacity-60">
                            <MorphIcon icon={X} size={16} strokeWidth={1} />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
