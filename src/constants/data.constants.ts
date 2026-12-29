import type { Poster } from "../types/poster.interface";
import berlinContest2024 from "../assets/project_images/berlin_contest_2024.webp";
import { MEDIA_PATHS } from "./assets.constants";

// Grabaciones libres de Wikimedia Commons, provisionales hasta tener la música real
const SAMPLE_TRACKS = [
  { title: "Chopin — Nocturne Op. 9 No. 2", src: "/audio/nocturne-op9-no2.mp3" },
  { title: "Chopin — Nocturne in C minor, B. 108", src: "/audio/nocturne-c-minor.mp3" },
];

//

const PROJECT = [
  {
    id: "berlin_2024",
    featured: true,
    title: "Trail of light",
    year: "2024",
    director: "Peter Strickland",
    categories: "Rescore for the contest",
    img: berlinContest2024,
    alt: "berlin international film festival 2024 poster",
    description: "An epic and adventurous score for the short film 'Trail of Light'",
    largeDescription: "An epic and adventurous score for the short film 'Trail of Light'. The score is a mix of classical and modern elements, with a focus on creating a sense of adventure and mystery. The score is a mix of classical and modern elements, with a focus on creating a sense of adventure and mystery.",
    videoUrl: MEDIA_PATHS.VIDEO_LANDING,
    videoPosterUrl: MEDIA_PATHS.POSTER_LANDING
  },
  {
    id: "skuggi",
    featured: true,
    title: "Skuggi",
    year: "2023",
    director: "TBA",
    categories: "Original Score & Sound Design",
    img: "https://images.unsplash.com/photo-1489846986031-7cea03ab8fd0?w=600&h=900&fit=crop&auto=format",
    alt: "Solitary figure walking between trees at dusk",
    description: "A solitary journey through a quiet forest at dusk.",
    largeDescription: "Skuggi follows a solitary figure moving through a quiet forest at dusk, where fading light and long shadows turn the journey inward. The score traces the space between uncertainty and calm, allowing each step to linger in the silence.",
    tracks: [SAMPLE_TRACKS[1]],
  },
  {
    id: "nacht",
    featured: true,
    title: "Nacht",
    year: "2023",
    director: "TBA",
    categories: "Original Score",
    img: "https://images.unsplash.com/photo-1572283046480-e990be92d301?w=600&h=900&fit=crop&auto=format",
    alt: "Dimly lit gas station at night under a single overhead light",
    description: "A nocturnal encounter beneath the lonely glow of a gas station.",
    largeDescription: "Nacht captures the stillness of a late-night encounter beneath the lonely glow of a gas station. Sparse textures and distant harmonies create a suspended moment in which isolation becomes strangely intimate.",
    tracks: [SAMPLE_TRACKS[0]],
  },
  {
    id: "stille",
    featured: true,
    title: "Stille",
    year: "2022",
    director: "TBA",
    categories: "Orchestral Score",
    img: "https://images.unsplash.com/photo-1611419010196-a360856fc42f?w=600&h=900&fit=crop&auto=format",
    alt: "Silhouette of a lone figure against an empty landscape",
    description: "A lone silhouette suspended in a vast and silent landscape.",
    largeDescription: "Stille is a study of distance, silence, and the fragile presence of a lone figure in an open landscape. Its orchestral language grows slowly, revealing emotion through restraint rather than spectacle.",
    tracks: [SAMPLE_TRACKS[1]],
  },
  {
    id: "fjord",
    title: "Fjord",
    year: "2022",
    director: "TBA",
    categories: "Original Score",
    img: "https://images.unsplash.com/photo-1496619465405-721b2b66a868?w=600&h=900&fit=crop&auto=format",
    alt: "Mountain shrouded in white clouds and mist",
    description: "An atmospheric passage through mountains, clouds, and shifting mist.",
    largeDescription: "Fjord moves through a landscape shaped by mountains, cloud, and shifting mist. The music follows those changing contours with broad, atmospheric passages that suggest both the scale of nature and the intimacy of moving through it.",
    tracks: [SAMPLE_TRACKS[0]],
  },
  {
    id: "skog",
    title: "Skog",
    year: "2021",
    director: "TBA",
    categories: "Score & Ambient Textures",
    img: "https://images.unsplash.com/photo-1633885274919-04b5af171f8c?w=600&h=900&fit=crop&auto=format",
    alt: "Lone cyclist moving through a dark forest at night",
    description: "A solitary ride through the deep textures of a forest after dark.",
    largeDescription: "Skog explores the rhythm of a solitary ride through a forest after dark. Ambient textures, subtle pulses, and deep layers of sound mirror the movement between branches, shadows, and open stretches of road.",
    tracks: [SAMPLE_TRACKS[1]],
  },
  {
    id: "drift",
    title: "Drift",
    year: "2021",
    director: "TBA",
    categories: "Original Score",
    img: "https://images.unsplash.com/photo-1783287364666-72538236acf4?w=600&h=900&fit=crop&auto=format",
    alt: "Abstract atmospheric dark cinematic composition",
    description: "A drifting study in shadow, movement, and cinematic atmosphere.",
    largeDescription: "Drift is an abstract cinematic study in movement and shadow. Its score resists a fixed destination, allowing fragments of sound to gather, separate, and form an atmosphere that feels perpetually in motion.",
    tracks: [SAMPLE_TRACKS[0]],
  },
  {
    id: "echo",
    title: "Echo",
    year: "2020",
    director: "TBA",
    categories: "Chamber Score",
    img: "https://images.unsplash.com/photo-1715305278832-4e4a15d1a083?w=600&h=900&fit=crop&auto=format",
    alt: "Moody atmospheric film poster on a wall",
    description: "An intimate chamber piece shaped by memory and lingering echoes.",
    largeDescription: "Echo turns memory into an intimate chamber language. Small gestures and lingering repetitions create the feeling of a room after someone has left, where the past remains present in every returning sound.",
    tracks: [SAMPLE_TRACKS[1]],
  },
] as const satisfies readonly Poster[];

export type PosterTitle = (typeof PROJECT)[number]["title"];

export const POSTERS: Poster[] = PROJECT.map((poster) => ({ ...poster }));

export const SELECTED_WORKS: Poster[] = POSTERS.filter((poster) => poster.featured);
