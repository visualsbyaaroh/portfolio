import type { ImageMetadata } from 'astro';

import joyland from '../assets/artworks/selected/joyland/joyland.webp';
import zehnYellow from '../assets/artworks/selected/zehnvonzehn/portrait-yellow.webp';
import zehnGreen from '../assets/artworks/selected/zehnvonzehn/portrait-green.webp';
import zehnDisc from '../assets/artworks/selected/zehnvonzehn/disc-artwork.webp';
import seeEverything from '../assets/artworks/selected/you-can-see-everything/poster.webp';
import deathRides from '../assets/artworks/selected/death-rides-a-horse/poster.webp';
import yourMotherPrimary from '../assets/artworks/selected/your-mother/primary.webp';
import yourMotherAlternate from '../assets/artworks/selected/your-mother/alternate.webp';
import dieAnywayMockup from '../assets/artworks/selected/youre-going-to-die-anyway/book-mockup.webp';
import dieAnywayFlat from '../assets/artworks/selected/youre-going-to-die-anyway/flat-cover.webp';
import shuQi from '../assets/artworks/reserve/glamorous-shu-qi/editorial-study.webp';
import mifune from '../assets/artworks/reserve/mifune-vogue/cover.webp';
import moodA from '../assets/artworks/reserve/in-the-mood-for-love/design-a.webp';
import moodB from '../assets/artworks/reserve/in-the-mood-for-love/design-b.webp';
import chateauDor from '../assets/artworks/selected/chateau-dor/poster.webp';

export interface Artwork {
  src: ImageMetadata;
  alt: string;
  caption?: string;
}

export interface Recognition {
  enabled: boolean;
  text: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  type: string;
  status: 'Self-initiated' | 'Concept';
  description: string;
  published: boolean;
  order: number;
  cover: Artwork;
  images: Artwork[];
  galleryLayout?: 'stack' | 'pair-after-hero';
  recognition?: Recognition;
}

export const projects: Project[] = [
  {
    slug: 'joyland',
    title: 'Joyland',
    category: 'Film poster / Urdu typography',
    type: 'Alternate film poster',
    status: 'Self-initiated',
    description:
      "A self-initiated alternate poster for Joyland, combining film imagery with a typographic composition built around Urdu lettering and the film's ferris-wheel motif.",
    published: true,
    order: 1,
    cover: {
      src: joyland,
      alt: 'Alternate Joyland poster combining film imagery, Urdu lettering and a ferris-wheel motif.',
    },
    images: [
      {
        src: joyland,
        alt: 'Full alternate Joyland poster combining film imagery, Urdu lettering and a ferris-wheel motif.',
      },
    ],
    recognition: {
      enabled: false,
      text: '',
    },
  },
  {
    slug: 'zehnvonzehn',
    title: 'Zehnvonzehn',
    category: 'Music artwork / Packaging study',
    type: 'Music-related visual series',
    status: 'Self-initiated',
    description:
      'A series of experimental music-related visuals developed through vivid colour treatments, portrait manipulation and a CD artwork application.',
    published: true,
    order: 2,
    cover: {
      src: zehnYellow,
      alt: 'Yellow portrait artwork with a vivid red-haired figure, circular forms and dotted graphic marks.',
    },
    images: [
      {
        src: zehnYellow,
        alt: 'Yellow portrait artwork with a vivid red-haired figure, circular forms and dotted graphic marks.',
      },
      {
        src: zehnGreen,
        alt: 'Green and blue variation of the manipulated portrait with dotted graphic marks.',
      },
      {
        src: zehnDisc,
        alt: 'Compact disc artwork application set against a saturated yellow ground.',
        caption: 'CD artwork application.',
      },
    ],
    galleryLayout: 'pair-after-hero',
  },
  {
    slug: 'you-can-see-everything',
    title: 'You Can See Everything',
    category: 'Key art / Image manipulation',
    type: 'Alternate Film Poster',
    status: 'Concept',
    description:
      'An alternate film poster concept built around photographic manipulation, an altered face and a tightly integrated typographic treatment. For Nathan Fielder and Lance Oppenheim\'s documentary "You Can See Everything (2026)"',
    published: true,
    order: 3,
    cover: {
      src: seeEverything,
      alt: 'Key-art concept built around a manipulated photographic face and integrated typography.',
    },
    images: [
      {
        src: seeEverything,
        alt: 'Full key-art concept built around a manipulated photographic face and integrated typography.',
      },
    ],
  },
  {
    slug: 'death-rides-a-horse',
    title: 'Death Rides a Horse',
    category: 'Experimental poster / Typography',
    type: 'Experimental poster',
    status: 'Self-initiated',
    description:
      'An experimental poster bringing together photographic imagery, a veiled central figure, layered texture and typography across multiple scripts.',
    published: true,
    order: 4,
    cover: {
      src: deathRides,
      alt: 'Experimental poster with a veiled central figure, layered film imagery and multilingual typography.',
    },
    images: [
      {
        src: deathRides,
        alt: 'Full experimental poster with a veiled central figure, layered film imagery and multilingual typography.',
      },
    ],
  },
  {
    slug: 'your-mother',
    title: 'Your Mother, Your Mother, Your Mother',
    category: 'Collage / Experimental image-making',
    type: 'Experimental collage',
    status: 'Self-initiated',
    description:
      'A layered collage combining cinematic imagery, silhouetted forms and distressed typography. Two related treatments explore changes in contrast and visual depth.',
    published: true,
    order: 5,
    cover: {
      src: yourMotherPrimary,
      alt: 'Layered cinematic collage with silhouetted forms and distressed typography.',
    },
    images: [
      {
        src: yourMotherPrimary,
        alt: 'Primary layered collage combining cinematic imagery, silhouetted forms and distressed typography.',
      },
      {
        src: yourMotherAlternate,
        alt: 'Alternate collage treatment with changed contrast, texture and visual depth.',
      },
    ],
  },
  {
    slug: 'youre-going-to-die-anyway',
    title: "You're Going to Die Anyway",
    category: 'Packaging / Print presentation study',
    type: 'Cigarette box design study',
    status: 'Concept',
    description:
      'An experimental cigarette box design combining archival-looking photography, Japanese text and distressed print textures, shown both as a flat composition and a cigarette box mockup.',
    published: true,
    order: 6,
    cover: {
      src: dieAnywayMockup,
      alt: 'Cigarette box mockup showing a red, black and cream experimental packaging design on a pale surface.',
    },
    images: [
      {
        src: dieAnywayMockup,
        alt: 'Cigarette box mockup showing a red, black and cream experimental packaging design on a pale surface.',
        caption: 'Conceptual mockup; not presented as verified physical production.',
      },
      {
        src: dieAnywayFlat,
        alt: 'Flat cover composition using archival-looking photography, Japanese text and distressed red print textures.',
      },
    ],
  },
  {
    slug: 'chateau-dor',
    title: "Chateau D'Or",
    category: 'Film poster / Image manipulation',
    type: 'Alternate film poster',
    status: 'Self-initiated',
    description: 'A vintage French postage stamp frames a close-up portrait, with ornate lettering and postal marks giving the design a worn, collected feel.',
    published: true,
    order: 7,
    cover: {
      src: chateauDor,
      alt: "Poster portrait framed by a vintage green French postage stamp, with ornate Chateau D'Or lettering.",
    },
    images: [
      {
        src: chateauDor,
        alt: "Portrait and ornate lettering inside a distressed vintage French postage stamp design.",
      },
    ],
  },
  {
    slug: 'glamorous-shu-qi',
    title: 'Glamorous — Shu Qi',
    category: 'Editorial experiment',
    type: 'Editorial study',
    status: 'Concept',
    description: 'A reserved editorial image-making study centred on Shu Qi.',
    published: false,
    order: 7,
    cover: {
      src: shuQi,
      alt: 'Square editorial image-making study featuring Shu Qi.',
    },
    images: [{ src: shuQi, alt: 'Square editorial image-making study featuring Shu Qi.' }],
  },
  {
    slug: 'mifune-vogue',
    title: 'Mifune / Vogue',
    category: 'Fictional magazine cover',
    type: 'Editorial cover study',
    status: 'Concept',
    description: 'A reserved fictional magazine-cover direction featuring Toshiro Mifune.',
    published: false,
    order: 8,
    cover: {
      src: mifune,
      alt: 'Fictional magazine-cover study featuring Toshiro Mifune.',
    },
    images: [{ src: mifune, alt: 'Fictional magazine-cover study featuring Toshiro Mifune.' }],
  },
  {
    slug: 'in-the-mood-for-love',
    title: 'In the Mood for Love',
    category: 'Film-poster experiment',
    type: 'Poster directions',
    status: 'Concept',
    description: 'Two reserved visual directions for an experimental film-poster study.',
    published: false,
    order: 9,
    cover: {
      src: moodA,
      alt: 'First horizontal design direction for an In the Mood for Love poster experiment.',
    },
    images: [
      {
        src: moodA,
        alt: 'First horizontal design direction for an In the Mood for Love poster experiment.',
      },
      {
        src: moodB,
        alt: 'Second horizontal design direction for an In the Mood for Love poster experiment.',
      },
    ],
  },
];

export const liveProjects = projects
  .filter((project) => project.published)
  .sort((a, b) => a.order - b.order);

export const reserveProjects = projects
  .filter((project) => !project.published)
  .sort((a, b) => a.order - b.order);

export function getNextProject(project: Project): Project {
  const currentIndex = liveProjects.findIndex((item) => item.slug === project.slug);
  return liveProjects[(currentIndex + 1) % liveProjects.length];
}
