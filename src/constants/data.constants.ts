import type { Poster } from "../types/poster.interface";
import berlinContest2024 from "../assets/project_images/berlin_contest_2024.webp";
import { MEDIA_PATHS, PROJECT_AUDIO, PROJECT_IMAGES } from "./assets.constants";

// Grabaciones libres de Wikimedia Commons, provisionales hasta tener la música real
const SAMPLE_TRACKS = [
  { title: "Chopin — Nocturne Op. 9 No. 2", src: "/audio/nocturne-op9-no2.mp3" },
  { title: "Chopin — Nocturne in C minor, B. 108", src: "/audio/nocturne-c-minor.mp3" },
  { title: "Tender and darkness", src: PROJECT_AUDIO.DE_RAPTUS.TENDER_DARK },
  { title: "Tention", src: PROJECT_AUDIO.DE_RAPTUS.TENTION },
  { title: "Theme changed", src: PROJECT_AUDIO.DE_RAPTUS.THEME_CHANGED },
  { title: "No more", src: PROJECT_AUDIO.DE_RAPTUS.NO_MORE },
  { title: "Anamelys", src: PROJECT_AUDIO.MUJERES_QUE_SUENAN.ANAMELYS },
  { title: "Arte proscrito", src: PROJECT_AUDIO.MUJERES_QUE_SUENAN.ARTE_PROSCRITO },
  { title: "Compadecerse", src: PROJECT_AUDIO.MUJERES_QUE_SUENAN.COMPADECERSE },
  { title: "Daniela", src: PROJECT_AUDIO.MUJERES_QUE_SUENAN.DANIELA },
  { title: "Esperanza", src: PROJECT_AUDIO.MUJERES_QUE_SUENAN.ESPERANZA },
  { title: "Katy", src: PROJECT_AUDIO.MUJERES_QUE_SUENAN.KATY },
  { title: "Un país", src: PROJECT_AUDIO.MUJERES_QUE_SUENAN.UN_PAIS },  
  { title: "La culpa es de la salamandra", src: PROJECT_AUDIO.LA_CULPA_DE_LA_SALAMANDRA.LA_CULPA_DE_LA_SALAMANDRA },
  { title: "Monument view", src: PROJECT_AUDIO.LA_CULPA_DE_LA_SALAMANDRA.MONUMENTO_VIEW },
  { title: "Monument presence", src: PROJECT_AUDIO.LA_CULPA_DE_LA_SALAMANDRA.MONUMENTO_PRESENCE },
  { title: "Monument", src: PROJECT_AUDIO.LA_CULPA_DE_LA_SALAMANDRA.MONUMENT },
  { title: "Niebla", src: PROJECT_AUDIO.LA_CULPA_DE_LA_SALAMANDRA.NIEBLA },
  { title: "At the end violence", src: PROJECT_AUDIO.NO_ES_NO.AT_THE_END_VIOLENCE },
  { title: "Ending", src: PROJECT_AUDIO.NO_ES_NO.ENDING },
  { title: "Intro", src: PROJECT_AUDIO.NO_ES_NO.INTRO },
];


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
    id: "mujeres-que-suenan",
    featured: true,
    title: "Mujeres que sueñan un país",
    year: "2023",
    director: "Fernando Fraguela",
    categories: "Original Score",
    img: PROJECT_IMAGES.MUJERES_QUE_SUEÑAN,
    alt: "Mujeres que sueñan un país poster",
    description: "A score for the documentary film 'Mujeres que sueñan un país'",
    largeDescription: "Mujeres que sueñan un país is a score for the documentary film 'Mujeres que sueñan un país'. The score is a mix of classical and electronic approaches, with strings as supporting emotional elements and a minimal use of percussion. ",
    tracks: [SAMPLE_TRACKS[6], SAMPLE_TRACKS[7], SAMPLE_TRACKS[8], SAMPLE_TRACKS[9], SAMPLE_TRACKS[10], SAMPLE_TRACKS[11], SAMPLE_TRACKS[12]],
  },
  {
    id: "de_raptus",
    featured: true,
    title: "De Raptus",
    year: "2026",
    director: "Ivette Ávila",
    categories: "Original Score & Sound Design",
    img: PROJECT_IMAGES.DE_RAPTUS,
    alt: "De Raptus poster",
    description: "A score for the documentary film 'De Raptus' made from real statement of victims of male violence",
    largeDescription: "De Raptus is a score for the documentary film 'De Raptus' made from real statement of victims of male violence. The score is a mix of classical and electronic approaches, with a focus on creating a sense of adventure and mystery. The score is a mix of classical and electronic approaches, with a focus on creating a sense of adventure and mystery.",
    tracks: [SAMPLE_TRACKS[2], SAMPLE_TRACKS[3], SAMPLE_TRACKS[5], SAMPLE_TRACKS[4]],
  },
  {
    id: "la_culpa",
    featured: true,
    title: "La culpa es de la salamandra",
    year: "2022",
    director: "Yary Guinardo",
    categories: "Original Score",
    img: PROJECT_IMAGES.LA_CULPA_DE_LA_SALAMANDRA,
    alt: "Silhouette of a lone figure against an empty landscape",
    description: "A score for the documentary film 'La culpa es de la salamandra'",
    largeDescription: "La culpa es de la salamandra is a score for the documentary film 'La culpa es de la salamandra'. The score is a mix of classical and electronic approaches, with a focus on creating a sense of adventure and mystery. The score is a mix of classical and electronic approaches, with a focus on creating a sense of adventure and mystery.",
    tracks: [SAMPLE_TRACKS[13], SAMPLE_TRACKS[14], SAMPLE_TRACKS[15], SAMPLE_TRACKS[16], SAMPLE_TRACKS[17]],
  },
  {
    id: "no_es_no",
    title: "No es no",
    year: "2025",
    director: "Ivette Ávila",
    categories: "Original Score & Sound Design",
    img: PROJECT_IMAGES.NO_ES_NO,
    alt: "No es no poster",
    description: "A score for the documentary film 'No es no' made from real statement of victims of male violence",
    largeDescription: "No es no is a score for the documentary film 'No es no'. The score is a mix of classical and electronic approaches, with a focus on creating a sense of adventure and mystery. The score is a mix of classical and electronic approaches, with a focus on creating a sense of adventure and mystery.",
    tracks: [SAMPLE_TRACKS[18], SAMPLE_TRACKS[19], SAMPLE_TRACKS[20]],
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

// La vista de lista solo muestra los proyectos que tienen algo que escuchar
export const LIST_PROJECTS: Poster[] = POSTERS.filter((poster) => poster.tracks?.length);

export const SELECTED_WORKS: Poster[] = POSTERS.filter((poster) => poster.featured);
