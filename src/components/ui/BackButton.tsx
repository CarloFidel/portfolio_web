import { useState } from "react";
import { Link } from "react-router";
import { MorphIcon } from "morphicons/react";
import { ArrowLeft, type IconNode } from "lucide";
import { motion, useReducedMotion } from "motion/react";

// La misma flecha, estirada hacia la izquierda: morphicons anima el paso de una a otra
const LONG_ARROW_LEFT: IconNode = [
    ["path", { d: "m9 19-7-7 7-7" }],
    ["path", { d: "M22 12H2" }],
];

type Props = { label: string; className?: string } & ({ to: string; onClick?: never } | { to?: never; onClick: () => void });

export const BackButton = ({ label, className = "", to, onClick }: Props) => {
    const [stretched, setStretched] = useState(false);
    const reducedMotion = useReducedMotion();

    const props = {
        "aria-label": label,
        title: label,
        onPointerEnter: () => setStretched(true),
        onPointerLeave: () => setStretched(false),
        onFocus: () => setStretched(true),
        onBlur: () => setStretched(false),
        className: "inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-title/40 bg-background/65 text-title shadow-[0_2px_10px_rgb(0_0_0/0.35)] backdrop-blur-sm transition-colors hover:border-title hover:bg-background/85",
    };
    const icon = <MorphIcon icon={stretched ? LONG_ARROW_LEFT : ArrowLeft} spring="bouncy" reducedMotion="user" size={18} strokeWidth={1} />;

    // La animación va en un envoltorio para que la posición del botón (className) no interfiera
    return (
        <motion.div
            className={`w-fit ${className}`}
            initial={reducedMotion ? false : { opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
            {to ? <Link to={to} {...props}>{icon}</Link> : <button type="button" onClick={onClick} {...props}>{icon}</button>}
        </motion.div>
    );
};
