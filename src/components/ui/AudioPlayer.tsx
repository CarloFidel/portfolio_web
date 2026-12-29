import { MorphIcon } from "morphicons/react";
import { Pause, Play } from "lucide";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../contexts/language/LanguageContext";

const BARS = 130;
const FLAT_PEAKS: number[] = Array(BARS).fill(0.08);

// La ficha monta la versión móvil y la de escritorio: así cada audio se analiza una sola vez
const peaksCache = new Map<string, Promise<number[]>>();

const computePeaks = async (src: string) => {
    const response = await fetch(src);
    if (!response.ok) throw new Error(`No se pudo cargar ${src}`);
    const context = new OfflineAudioContext(1, 1, 44100);
    const audio = await context.decodeAudioData(await response.arrayBuffer());
    const samples = audio.getChannelData(0);
    const size = Math.floor(samples.length / BARS);
    const volumes = Array.from({ length: BARS }, (_, bar) => {
        let sum = 0;
        for (let i = bar * size; i < (bar + 1) * size; i++) sum += samples[i] * samples[i];
        return Math.sqrt(sum / size);
    });
    const max = Math.max(...volumes) || 1;
    return volumes.map((volume) => Math.max(volume / max, 0.08));
};

const loadPeaks = (src: string) => {
    let peaks = peaksCache.get(src);
    if (!peaks) {
        peaks = computePeaks(src);
        peaksCache.set(src, peaks);
        peaks.catch(() => peaksCache.delete(src));
    }
    return peaks;
};

const formatTime = (seconds: number) => {
    if (!Number.isFinite(seconds)) return "0:00";
    const minutes = Math.floor(seconds / 60);
    return `${minutes}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
};

interface Props {
    src: string;
    title: string;
}

export const AudioPlayer = ({ src, title }: Props) => {
    const { messages } = useLanguage();
    const audioRef = useRef<HTMLAudioElement>(null);
    const [peaks, setPeaks] = useState(FLAT_PEAKS);
    const [playing, setPlaying] = useState(false);
    const [time, setTime] = useState(0);
    const [duration, setDuration] = useState(0);

    useEffect(() => {
        let active = true;
        loadPeaks(src)
            .then((result) => { if (active) setPeaks(result); })
            // Sin onda el audio se sigue pudiendo reproducir
            .catch((error) => console.error(error));
        return () => { active = false; };
    }, [src]);

    const toggle = () => {
        const audio = audioRef.current;
        if (!audio) return;
        if (!audio.paused) {
            audio.pause();
            return;
        }
        // Solo suena una pista a la vez
        document.querySelectorAll<HTMLMediaElement>("audio, video").forEach((other) => other.pause());
        audio.play().catch((error) => console.error(error));
    };

    const seek = (next: number) => {
        if (audioRef.current) audioRef.current.currentTime = next;
        setTime(next);
    };

    const progress = duration ? time / duration : 0;

    return (
        <div className="flex w-full items-center gap-4">
            <audio
                ref={audioRef}
                src={src}
                preload="metadata"
                onLoadedMetadata={(event) => setDuration(event.currentTarget.duration)}
                onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => seek(0)}
            />
            <button
                type="button"
                onClick={toggle}
                aria-label={`${playing ? messages.ui.pause : messages.ui.play} ${title}`}
                className="flex size-12 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border text-title transition-opacity hover:opacity-70"
            >
                <MorphIcon icon={playing ? Pause : Play} reducedMotion="user" size={18} strokeWidth={1} aria-hidden="true" />
            </button>
            <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-foreground">{title}</p>
                <div className="relative mt-2 h-12 rounded has-focus-visible:outline-2 has-focus-visible:outline-title">
                    <div className="flex h-full items-center justify-between" aria-hidden="true">
                        {peaks.map((peak, index) => (
                            <span
                                key={index}
                                className={`w-px shrink-0 rounded-full md:w-0.5 ${index / BARS < progress ? "bg-title" : "bg-muted/40"}`}
                                style={{ height: `${peak * 100}%` }}
                            />
                        ))}
                    </div>
                    {/* Control invisible sobre la onda: permite saltar con ratón, dedo o teclado */}
                    <input
                        type="range"
                        min={0}
                        max={duration || 0}
                        step="any"
                        value={time}
                        onChange={(event) => seek(Number(event.target.value))}
                        aria-label={`${messages.ui.seek} ${title}`}
                        aria-valuetext={`${formatTime(time)} / ${formatTime(duration)}`}
                        className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                    />
                </div>
                <div className="mt-1 flex justify-between text-xs tabular-nums text-muted">
                    <span>{formatTime(time)}</span>
                    <span>{formatTime(duration)}</span>
                </div>
            </div>
        </div>
    );
};
