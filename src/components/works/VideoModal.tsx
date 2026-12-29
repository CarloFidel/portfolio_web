import { useRef, useState } from "react";
import { MorphIcon } from "morphicons/react";
import { Play, X } from "lucide";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLanguage } from "../../contexts/language/LanguageContext";
import { VideoPlayer } from "../ui/VideoPlayer";

interface Props {
    title: string;
    videoUrl: string;
    posterUrl: string;
}

/** Botón de play sobre la carátula que abre el vídeo en una ventana. El contenedor debe ser `relative`. */
export const VideoModal = ({ title, videoUrl, posterUrl }: Props) => {
    const { messages } = useLanguage();
    const reducedMotion = useReducedMotion();
    const [open, setOpen] = useState(false);
    const trigger = useRef<HTMLButtonElement>(null);
    const dialogRef = useRef<HTMLDialogElement>(null);
    const fade = { duration: reducedMotion ? 0 : 0.35 };

    const openVideo = () => {
        document.querySelectorAll("audio").forEach((audio) => audio.pause());
        setOpen(true);
    };

    const close = () => setOpen(false);

    return (
        <>
            <button
                ref={trigger}
                type="button"
                onClick={openVideo}
                aria-label={`${messages.ui.play} ${title}`}
                className="absolute left-1/2 top-1/2 z-10 flex size-16 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/60 bg-black/30 text-white backdrop-blur-md transition-transform hover:scale-110 motion-reduce:transform-none"
            >
                <MorphIcon icon={Play} size={24} strokeWidth={1} />
            </button>
            <AnimatePresence>
                {open && (
                    <motion.dialog
                        // showModal deja el diálogo por encima de todo y atrapa el foco
                        ref={(dialog: HTMLDialogElement | null) => { dialogRef.current = dialog; if (dialog && !dialog.open && open) dialog.showModal(); }}
                        aria-label={title}
                        onCancel={(event) => { event.preventDefault(); close(); }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        // Al acabar el fundido de salida se cierra el diálogo y el foco vuelve al botón
                        onAnimationComplete={(animation) => {
                            if (typeof animation !== "object" || !("opacity" in animation) || animation.opacity !== 0) return;
                            dialogRef.current?.close();
                            trigger.current?.focus({ preventScroll: true });
                        }}
                        transition={fade}
                        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-black/50 backdrop-blur-xl backdrop:bg-transparent"
                    >
                        <div className="flex h-full w-full items-center justify-center p-4 md:p-10" onClick={(event) => { if (event.target === event.currentTarget) close(); }}>
                            <div className="w-full max-w-[min(64rem,140dvh)]">
                                <div className="mb-3 flex justify-end">
                                    <button type="button" onClick={close} aria-label={messages.ui.close} className="cursor-pointer p-2 text-white transition-opacity hover:opacity-60">
                                        <MorphIcon icon={X} size={24} strokeWidth={1} />
                                    </button>
                                </div>
                                <div className="aspect-video overflow-hidden rounded-2xl bg-black shadow-2xl">
                                    <VideoPlayer videoUrl={videoUrl} posterUrl={posterUrl} autoPlay={false} startPlaying />
                                </div>
                            </div>
                        </div>
                    </motion.dialog>
                )}
            </AnimatePresence>
        </>
    );
};
