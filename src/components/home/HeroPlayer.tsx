import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { MorphIcon } from "morphicons/react";
import { ListMusic, Pause, Play, X } from "lucide"; // data, not components
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { PROJECT_AUDIO } from "../../constants/assets.constants";
import { useLanguage } from "../../contexts/language/LanguageContext";

const { LA_CULPA_DE_LA_SALAMANDRA: CULPA, DE_RAPTUS: RAPTUS, MUJERES_QUE_SUENAN: MUJERES } = PROJECT_AUDIO;

const PROJECTS = [
    {
        project: "La culpa fue de la salamandra",
        tracks: [
            { title: "La culpa fue de la salamandra", src: CULPA.LA_CULPA_DE_LA_SALAMANDRA },
            { title: "Monument view", src: CULPA.MONUMENTO_VIEW },
            { title: "Monument presence", src: CULPA.MONUMENTO_PRESENCE },
            { title: "Monument", src: CULPA.MONUMENT },
            { title: "Niebla", src: CULPA.NIEBLA },
        ],
    },
    {
        project: "De Raptus",
        tracks: [
            { title: "Tender and darkness", src: RAPTUS.TENDER_DARK },
            { title: "Tention", src: RAPTUS.TENTION },
            { title: "Theme changed", src: RAPTUS.THEME_CHANGED },
            { title: "No more", src: RAPTUS.NO_MORE },
        ],
    },
    {
        project: "Mujeres que sueñan un país",
        tracks: [
            { title: "Anamelys", src: MUJERES.ANAMELYS },
            { title: "Arte proscrito", src: MUJERES.ARTE_PROSCRITO },
            { title: "Compadecerse", src: MUJERES.COMPADECERSE },
            { title: "Daniela", src: MUJERES.DANIELA },
            { title: "Esperanza", src: MUJERES.ESPERANZA },
            { title: "Katy", src: MUJERES.KATY },
            { title: "Un país", src: MUJERES.UN_PAIS },
        ],
    },
];

const TRACKS = PROJECTS.flatMap(({ project, tracks }) => tracks.map((track) => ({ ...track, project })));
const FIRST_TRACK = TRACKS.findIndex((track) => track.src === CULPA.MONUMENTO_VIEW);

// Vino, terracota, ocre, verde salvia, azul acero y violeta
const TONES = ["90, 26, 46", "100, 46, 32", "102, 80, 38", "40, 76, 56", "34, 66, 98", "68, 48, 96"];

const BUTTON_CLASS = "flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full text-title/80 transition-colors hover:bg-title/5 hover:text-title focus-visible:outline-1 focus-visible:outline-title/50 lg:bg-title/45 lg:text-[#0c0c0c] lg:hover:bg-title/70 lg:hover:text-[#0c0c0c] lg:focus-visible:outline-title";

interface Props {
    // Contenedor al pie de la hero donde se dibuja la línea divisoria
    lineSlot: HTMLElement | null;
}

export const HeroPlayer = ({ lineSlot }: Props) => {
    const { messages } = useLanguage();
    const reduceMotion = useReducedMotion();
    // Mientras nadie haya pulsado play, un anillo invita a hacerlo
    const [hasPlayed, setHasPlayed] = useState(false);
    const listButtonRef = useRef<HTMLButtonElement>(null);
    const listRef = useRef<HTMLDivElement>(null);

    const audioRef = useRef<HTMLAudioElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const contextRef = useRef<AudioContext | null>(null);
    const analyserRef = useRef<AnalyserNode | null>(null);
    const autoPlay = useRef(false);
    const [index, setIndex] = useState(FIRST_TRACK);
    const [playing, setPlaying] = useState(false);
    const [listOpen, setListOpen] = useState(false);
    const [time, setTime] = useState(0);
    const [duration, setDuration] = useState(0);

    const track = TRACKS[index];

    const play = () => {
        const audio = audioRef.current;
        if (!audio) return;
        // El analizador solo se puede crear tras una interacción del usuario
        if (!contextRef.current) {
            const context = new AudioContext();
            const analyser = context.createAnalyser();
            analyser.fftSize = 1024;
            context.createMediaElementSource(audio).connect(analyser);
            analyser.connect(context.destination);
            contextRef.current = context;
            analyserRef.current = analyser;
        }
        void contextRef.current.resume();
        // Solo suena una pista a la vez
        document.querySelectorAll<HTMLMediaElement>("audio, video").forEach((other) => {
            if (other !== audio && !other.muted) other.pause();
        });
        audio.play().catch((error) => console.error(error));
    };

    const toggle = () => {
        if (audioRef.current?.paused) play();
        else audioRef.current?.pause();
    };

    const select = (next: number) => {
        setListOpen(false);
        if (next === index) {
            play();
            return;
        }
        autoPlay.current = true;
        setTime(0);
        setDuration(0);
        setIndex(next);
    };

    const seek = (next: number) => {
        if (audioRef.current) audioRef.current.currentTime = next;
        setTime(next);
    };

    // Con la lista abierta, un clic fuera de ella (o Escape) la cierra
    useEffect(() => {
        if (!listOpen) return;
        const onPointerDown = (event: PointerEvent) => {
            const target = event.target as Node;
            if (!listButtonRef.current?.contains(target) && !listRef.current?.contains(target)) setListOpen(false);
        };
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") setListOpen(false);
        };
        document.addEventListener("pointerdown", onPointerDown);
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.removeEventListener("pointerdown", onPointerDown);
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [listOpen]);

    useEffect(() => {
        if (!autoPlay.current) return;
        autoPlay.current = false;
        play();
    }, [index]);

    // Si suena otro vídeo o audio con volumen, el de la portada se calla
    useEffect(() => {
        const onOtherMedia = (event: Event) => {
            const other = event.target as HTMLMediaElement;
            if (other !== audioRef.current && !other.muted && !other.paused) audioRef.current?.pause();
        };
        document.addEventListener("play", onOtherMedia, true);
        document.addEventListener("volumechange", onOtherMedia, true);
        return () => {
            document.removeEventListener("play", onOtherMedia, true);
            document.removeEventListener("volumechange", onOtherMedia, true);
        };
    }, []);

    // Línea divisoria: recta en reposo, ondula con la música y deja un resplandor de color
    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas?.getContext("2d");
        if (!canvas || !context) return;
        const samples = new Uint8Array(1024);
        let amplitude = 0;
        let phase = 0;
        let frame = 0;

        const draw = () => {
            const ratio = window.devicePixelRatio;
            const { clientWidth: width, clientHeight: height } = canvas;
            canvas.width = width * ratio;
            canvas.height = height * ratio;
            context.scale(ratio, ratio);

            const audio = audioRef.current;
            const analyser = analyserRef.current;
            let volume = 0;
            if (analyser && audio && !audio.paused && !reduceMotion) {
                analyser.getByteTimeDomainData(samples);
                for (const sample of samples) volume += ((sample - 128) / 128) ** 2;
                volume = Math.sqrt(volume / samples.length);
            }
            const target = Math.min(volume * 2.4, 1);

            // Sube rápido y vuelve al reposo despacio
            amplitude += (target - amplitude) * (target > amplitude ? 0.045 : 0.02);
            phase += 0.012 + amplitude * 0.03;

            const trace = (lag: number) => {
                context.beginPath();
                for (let x = 0; x <= width; x += 3) {
                    const envelope = Math.sin((Math.PI * x) / width) ** 1.5;
                    const wave = Math.sin(x * 0.011 - (phase - lag) * 2) * 0.65 + Math.sin(x * 0.027 + (phase - lag) * 1.3) * 0.35;
                    context.lineTo(x, height / 2 + envelope * Math.min(height * 0.3, amplitude * 75) * wave);
                }
            };

            const glow = Math.min(1, amplitude * 7);
            if (glow > 0.01) {
                TONES.forEach((tone, index) => {
                    const lag = (index - (TONES.length - 1) / 2) * 0.55;
                    // Cada curva rellena con su color el espacio hasta la línea base
                    trace(lag);
                    context.lineTo(width, height / 2);
                    context.lineTo(0, height / 2);
                    context.closePath();
                    context.fillStyle = `rgba(${tone}, ${0.42 * glow})`;
                    context.fill();

                    context.save();
                    context.strokeStyle = `rgba(${tone}, ${glow})`;
                    context.shadowColor = `rgba(${tone}, ${0.6 * glow})`;
                    context.shadowBlur = 3 * ratio;
                    context.lineWidth = 1.7;
                    trace(lag);
                    context.stroke();
                    context.restore();
                });
            }

            context.strokeStyle = getComputedStyle(canvas).color;
            context.globalAlpha = 0.4;
            context.lineWidth = 0.9;
            trace(0);
            context.stroke();
            context.globalAlpha = 1;

            frame = requestAnimationFrame(draw);
        };

        frame = requestAnimationFrame(draw);
        return () => cancelAnimationFrame(frame);
    }, [lineSlot, reduceMotion]);

    useEffect(() => () => {
        void contextRef.current?.close();
        contextRef.current = null;
    }, []);

    return (
        <div className="relative w-full text-left">
            <audio
                ref={audioRef}
                src={track.src}
                preload="metadata"
                onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
                onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
                onPlay={() => {
                    setPlaying(true);
                    setHasPlayed(true);
                }}
                onPause={() => setPlaying(false)}
                onEnded={() => select((index + 1) % TRACKS.length)}
            />

            {/* En móvil y tablet solo los dos botones, en las esquinas inferiores de la foto */}
            <div className="flex items-center gap-2 rounded-2xl p-3 max-lg:justify-between max-lg:p-0 lg:p-0">
                {/* En escritorio es más grande que el resto: el punto de mayor peso del reproductor */}
                <div className="relative shrink-0">
                    {!hasPlayed && !reduceMotion && (
                        <motion.span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 rounded-full border border-title max-lg:hidden"
                            initial={{ scale: 1, opacity: 0 }}
                            animate={{ scale: [1, 1.6], opacity: [0.7, 0] }}
                            transition={{ duration: 2.2, delay: 2.6, repeat: Infinity, repeatDelay: 0.6, ease: "easeOut" }}
                        />
                    )}
                    <button
                        type="button"
                        onClick={toggle}
                        aria-label={`${playing ? messages.ui.pause : messages.ui.play} ${track.title}`}
                        className={`${BUTTON_CLASS} max-lg:size-11! max-lg:border max-lg:border-title/20 max-lg:bg-background/40 max-lg:backdrop-blur-[3px] lg:size-12! lg:hover:scale-105 lg:transition-[background-color,scale]`}
                    >
                        <MorphIcon icon={playing ? Pause : Play} reducedMotion="user" size={18} strokeWidth={1} aria-hidden="true" />
                    </button>
                </div>
                <div className="min-w-0 flex-1 max-lg:hidden">
                    <p className="truncate font-serif text-xl leading-tight text-title">{track.title}</p>
                    <p className="truncate text-xs uppercase tracking-widest text-title/75 lg:text-title">{track.project}</p>
                </div>
                <button
                    type="button"
                    ref={listButtonRef}
                        onClick={() => setListOpen((open) => !open)}
                    aria-expanded={listOpen}
                    aria-label={messages.ui.listView}
                    className={`${BUTTON_CLASS} size-7! max-lg:size-11! max-lg:border max-lg:border-title/20 max-lg:bg-background/40 max-lg:backdrop-blur-[3px] transition-[background-color,color,rotate] duration-300 aria-expanded:rotate-90 aria-expanded:bg-title! aria-expanded:text-background!`}
                >
                    <MorphIcon icon={listOpen ? X : ListMusic} reducedMotion="user" size={14} strokeWidth={1.} aria-hidden="true" />
                </button>
            </div>

            <AnimatePresence>
                {listOpen && (
                    <motion.div
                        ref={listRef}
                    initial={reduceMotion ? false : { opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: reduceMotion ? 0 : 8, scale: reduceMotion ? 1 : 0.97 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute right-0 top-full z-20 mt-2 w-64 max-h-[min(36svh,270px)] lg:top-auto lg:bottom-full lg:mb-2 overflow-y-auto scrollbar-none [&::-webkit-scrollbar]:hidden rounded-xl bg-background/60 px-3 py-2 backdrop-blur-xl">
                        {PROJECTS.map(({ project, tracks }) => (
                            <div key={project} className="mb-2 last:mb-0">
                                <p className="mb-1 text-[10px] uppercase tracking-[0.14em] text-title/40">{project}</p>
                                {tracks.map((item) => (
                                    <button
                                        key={item.src}
                                        type="button"
                                        onClick={() => {
                                        select(TRACKS.findIndex((other) => other.src === item.src));
                                        setListOpen(false);
                                    }}
                                        aria-current={item.src === track.src}
                                        className="block w-full cursor-pointer py-0.5 text-left font-serif text-base text-title/60 transition-colors hover:text-title aria-current=true:italic aria-current=true:text-title"
                                    >
                                        {item.title}
                                    </button>
                                ))}
                            </div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {lineSlot && createPortal(
                <div className="relative h-full w-full has-focus-visible:outline-1 has-focus-visible:outline-title/50">
                    <canvas
                        ref={canvasRef}
                        aria-hidden="true"
                        className="h-full w-full text-title mask-l-from-82% mask-r-from-82%"
                    />
                    {/* Control invisible sobre la línea: permite saltar a otro momento de la pista */}
                    <input
                        type="range"
                        min={0}
                        max={duration || 0}
                        step="any"
                        value={time}
                        onChange={(event) => seek(Number(event.target.value))}
                        aria-label={`${messages.ui.seek} ${track.title}`}
                        className="absolute inset-x-0 top-1/2 h-6 w-full -translate-y-1/2 cursor-pointer opacity-0"
                    />
                </div>,
                lineSlot,
            )}
        </div>
    );
};
