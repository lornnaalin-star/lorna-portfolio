// ✏️ Profile photo. To change it, replace src/assets/lorna-portrait.jpg
// (keep the same name), or import a different file here.
import portraitImg from "@/assets/lorna-portrait.jpg";
// ✏️ Artwork images (Studio section). Add new files to src/assets/art/ and import them here.
import artViolinAndLilies from "@/assets/art/violin-and-lilies.jpg";
import artRabbitBetweenUs from "@/assets/art/the-rabbit-between-us.jpg";
import artTwoChildren from "@/assets/art/two-children-looking-up.jpg";
import artUnderTheLamp from "@/assets/art/under-the-lamp.jpg";
import artSeaWind from "@/assets/art/sea-wind.jpg";
import artRosesInGlass from "@/assets/art/roses-in-glass.jpg";
import artSunflowers from "@/assets/art/sunflowers-at-dusk.jpg";
import artGirlInPolkaDots from "@/assets/art/girl-in-polka-dots.jpg";
import artStillLifeWineGlass from "@/assets/art/still-life-with-wine-glass.jpg";
import artApplesInFolds from "@/assets/art/apples-in-the-folds.jpg";
import artTwoOnAPlate from "@/assets/art/two-on-a-plate.jpg";

/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONTENT
 *  Almost every word on the site lives in this file.
 *  Edit text, links and lists here — components read from it.
 * ─────────────────────────────────────────────────────────────
 */

// ✏️ Basic identity — used in the nav, footer and page metadata.
export const profile = {
  name: "Lorna Lin",
  monogram: "LL",
  school: "Penn ’26",
  studies: "Economics & Political Science",
  metaTitle: "Lorna Lin — Connecting people and ideas",
  metaDescription:
    "Lorna Lin connects people, ideas and institutions across finance, policy, media and culture. Penn ’26, Economics & Political Science.",
};

// ✏️ Links — replace the placeholder URLs with your own.
export const links = {
  email: "lornalin@sas.upenn.edu",
  linkedin: "https://www.linkedin.com/in/lorna-lin/",
  github: "https://github.com/lornnaalin-star",
  // ✏️ The Meridian — the publication you're building. Leave "" to hide the links.
  meridian: "https://readthemeridian.org/",
  // ✏️ Your art account (Poiesis Studio)
  instagram: "https://www.instagram.com/poiesis_studio/",
  // ✏️ Live Instagram feed for the Studio section (from behold.so — see README).
  // Paste your Behold JSON feed URL here, e.g. "https://feeds.behold.so/AbC123...".
  // Leave "" to show the pieces listed in `artworks` instead.
  instagramFeed: "",
  // Where the “Ask for an introduction” button goes. A pre-filled email by default.
  introduction:
    "mailto:lornalin@sas.upenn.edu?subject=Introduction%20request&body=Hi%20Lorna%2C%0A%0AI%E2%80%99d%20love%20an%20introduction%20to%20",
};

// ✏️ Top navigation. `id` must match the section id on the page.
export const navItems = [
  { id: "daydream", label: "Daydream" },
  { id: "rooms", label: "Rooms" },
  { id: "fields", label: "Fields" },
  { id: "writing", label: "Writing" },
  { id: "studio", label: "Studio" },
  { id: "connect", label: "Connect" },
] as const;

// ✏️ HERO (Daydream)
export const hero = {
  eyebrow: ["Daydream artist", "Connector", "Writer"],
  // The headline is split into three parts so the middle phrase
  // can be set in wine-red italic. Change any of the three.
  headline: {
    before: "I connect people and ideas",
    highlight: "across the rooms",
    after: "they rarely share.",
  },
  intro:
    "I’m Lorna Lin. I let my mind wander between policy, capital, institutions, and culture — and write down what I find.",
  primaryCta: { label: "Ask for an introduction", href: links.introduction },
  // Shows "Read The Meridian" once links.meridian is set; until then, points to your writing.
  secondaryCta: links.meridian
    ? { label: "Read The Meridian", href: links.meridian }
    : { label: "Read my writing", href: "#writing" },
  quote: {
    text: "The best conversations happen in doorways — half in one room, already curious about the next.",
    attribution: "from a notebook, somewhere between Locust Walk and Wall Street",
  },
  portrait: {
    src: portraitImg,
    alt: "Lorna Lin in a pink suit outside the U.S. Treasury Department in Washington, D.C.",
    caption: "The Treasury, Washington, D.C.",
    // Which part of the photo stays in frame when cropped (CSS object-position).
    focus: "50% 30%",
  },
  // Small margin notes shown beside the hero on large screens.
  marginalia: [
    { label: "Currently", value: "Penn ’26 · Econ & PoliSci" },
    { label: "Thinking about", value: "Why some institutions earn trust" },
    { label: "Building", value: "The Meridian" },
    { label: "Reading", value: "Anything with footnotes" },
  ],
};

// ✏️ ROOMS — the spaces you move through.
export type Room = {
  name: string;
  /** one-line descriptor shown under the name */
  tagline: string;
  /** short reflection — 1–2 sentences */
  reflection: string;
};

export const roomsIntro = {
  eyebrow: "II · Rooms",
  title: "The rooms I move through",
  body: "Each has its own language, its own unspoken rules, and its own way of deciding what matters. I try to learn them well enough to carry ideas between them.",
};

export const rooms: Room[] = [
  {
    name: "Finance",
    tagline: "Where risk gets a price",
    reflection:
      "Markets are stories people agree to believe at a number. I’m interested in who gets to tell them.",
  },
  {
    name: "Policy",
    tagline: "Where intention meets design",
    reflection:
      "Good policy is a kind of empathy at scale — imagining the person on the other end of the rule.",
  },
  {
    name: "Media",
    tagline: "Where attention is allocated",
    reflection:
      "What we notice shapes what we fund, fix and forgive. Framing is never neutral.",
  },
  {
    name: "Startups",
    tagline: "Where conviction precedes proof",
    reflection:
      "Founders build in the gap between what is and what could be. I love sitting in that gap with them.",
  },
  {
    name: "Culture",
    tagline: "Where taste becomes meaning",
    reflection:
      "Culture moves before institutions do. It is the early signal, if you know how to listen.",
  },
  {
    name: "Community",
    tagline: "Where people become a ‘we’",
    reflection:
      "Every lasting thing I’ve seen started with a small group of people who trusted each other first.",
  },
];

// ✏️ FIELDS — the themes you think about.
export type Field = {
  name: string;
  /** the open question the field holds for you */
  question: string;
};

export const fieldsIntro = {
  eyebrow: "III · Fields",
  title: "Fields of attention",
  body: "Not subjects so much as questions I keep returning to. Hover or tap one to see what it asks of me.",
};

export const fields: Field[] = [
  { name: "Institutions", question: "What makes a rule feel legitimate to the people who live under it?" },
  { name: "Markets", question: "When do prices tell the truth — and when do they tell us what we want to hear?" },
  { name: "Power", question: "Who sets the agenda before anyone gets to vote on it?" },
  { name: "Human behavior", question: "Why do reasonable people make the same unreasonable choices?" },
  { name: "Belonging", question: "What do we owe the groups that make us who we are?" },
  { name: "Narrative", question: "How does a story become a policy, a company, a movement?" },
  { name: "Innovation", question: "What has to be true for something new to be allowed to exist?" },
];

// ✏️ WRITING — editorial archive. Replace placeholders as you publish.
export type Post = {
  slug: string;
  title: string;
  kind: "Essay" | "Reflection" | "Notes" | "Dispatch";
  date: string; // free-form display text, e.g. "Fall 2026"
  readTime: string;
  excerpt: string;
  /** optional external link (e.g. to The Meridian). If absent, links to /writing/[slug]. */
  href?: string;
  featured?: boolean;
  body?: string[];
};

export const writingIntro = {
  eyebrow: "IV · Writing",
  title: "An archive in progress",
  body: "Essays, reflections and notes — written to think, kept to remember.",
};

export const posts: Post[] = [
  {
    slug: "the-power-of-perspective",
    title: "The Power of Perspective",
    kind: "Essay",
    date: "Fall 2026",
    readTime: "8 min",
    excerpt:
      "On standing in different rooms long enough that the furniture starts to look different — and why that is the most underrated skill in any career.",
    featured: true,
    body: [
      "I used to think perspective was mostly a matter of intelligence. The more I’ve learned, the more I’ve come to see it as a form of curiosity that becomes practical skill. People who can move between rooms without losing themselves tend to notice patterns others miss.",
      "That is not a glamorous talent. It often looks like listening carefully, asking the question that feels slightly off-script, and letting the obvious answer get complicated before you decide it is right. It is less about being clever than about being willing to be changed by what you encounter.",
      "The people I admire most do not flatten the differences between places. They learn the rules of each room, then carry them with them without becoming trapped by any one of them. That is the real advantage: not mastering one world perfectly, but becoming fluent across several without losing your center.",
    ],
  },
  {
    slug: "bringing-love-to-politics",
    title: "Bringing Love to Politics",
    kind: "Essay",
    date: "Fall 2026",
    readTime: "6 min",
    excerpt: "What would change if we designed civic life around care rather than contest?",
    body: [
      "Politics is often described as a contest of interests, but it is also a contest of imagination. What we decide to believe is possible shapes what we believe is worth trying. If a system is only built to allocate power, it will often miss the emotional infrastructure that makes shared life possible.",
      "I do not mean sentimentality. I mean attention. Care is not softness; it is a way of recognizing that the people affected by a rule have a life that continues after the policy meeting ends. If we want institutions to earn trust, they have to make room for tenderness without making it naive.",
      "The challenge is not to replace disagreement with harmony. It is to remember that people are not abstractions in a spreadsheet. They are neighbors, workers, students, parents, and friends who need to feel seen by the structures they are asked to obey.",
    ],
  },
  {
    slug: "notes-on-institutions",
    title: "Notes on Institutions",
    kind: "Notes",
    date: "Summer 2026",
    readTime: "5 min",
    excerpt: "Fragments on trust, memory and the slow machinery that holds a society together.",
    body: [
      "Institutions are often treated as fixed things: a building, a law, a board, a procedure. But most of the work they do is invisible. They keep memory, coordinate expectations, and create the conditions under which everyday life can keep moving without everyone re-negotiating everything from scratch.",
      "Trust is not a small matter here. It accumulates slowly. It survives as the rhythm of reliable action rather than as the grand statement of a mission. When an institution begins to fail, people do not necessarily stop believing in the idea of it; they notice the gap between what it promises and what it actually does.",
      "The deepest challenge is not to preserve institutions as they are, but to keep them capable of learning. The best ones are not static; they are the ones that remember why they began and are honest enough to change when the world has changed around them.",
    ],
  },
  {
    slug: "between-wall-street-and-silicon-valley",
    title: "Between Wall Street and Silicon Valley",
    kind: "Dispatch",
    date: "Spring 2026",
    readTime: "7 min",
    excerpt: "Two cultures that both price the future — and almost never agree on what it’s worth.",
    body: [
      "Both spaces are animated by ambition, but they do not speak the same language about value. Wall Street often begins from the question of risk and returns. Silicon Valley begins from the question of possibility and scale. Their differences are not trivial; they reflect different ideas about what counts as a meaningful contribution to society.",
      "What is striking to me is how often the same people move between these worlds and return carrying different assumptions. One room rewards certainty, the other rewards speed, and both are vulnerable to the story they tell themselves about the future. The tension is not simply financial; it is cultural and moral.",
      "I think the real question is not which system is right, but which one is accountable to the people who live under it. The future will be shaped by institutions that can translate vision into responsibility, not just momentum into profit.",
    ],
  },
  {
    slug: "reflections",
    title: "Reflections",
    kind: "Reflection",
    date: "Ongoing",
    readTime: "—",
    excerpt: "A running notebook of smaller thoughts that haven’t grown into essays yet.",
    body: [
      "Some of the best ideas arrive as fragments. A sentence overheard on a sidewalk, a paragraph in a book that feels strangely familiar, a conversation that makes a person seem more complex than the label attached to them. These are the pieces that do not yet belong to a larger argument, but they still deserve to be kept.",
      "This notebook is a reminder that thinking is not always linear. It can be recursive, iterative, and a little bit messy. The point is not to be polished before you begin, but to keep returning to what seems important enough to notice.",
      "I write these notes to keep my attention honest. They are not final answers, only faithful questions. And sometimes, a good question is more useful than a perfect answer.",
    ],
  },
];

// ✏️ THE MERIDIAN — shown as a feature card at the end of the Writing section.
export const meridianFeature = {
  label: "Currently building",
  title: "The Meridian",
  body: "A publication I’m building — a place for essays and conversations that cross the lines between disciplines.",
  linkLabel: "readthemeridian.org",
};

// ✏️ STUDIO — your artwork (Poiesis Studio).
export type Artwork = {
  title: string;
  /** e.g. "Oil on canvas", "Watercolor", "Charcoal on paper" */
  medium?: string;
  year?: string;
  /** The story behind the piece — shown when someone opens it. */
  story?: string;
  /**
   * The picture. Put the file in src/assets/art/ and import it at the top of
   * this file, then set  image: yourImport.  Without an image, a soft placeholder is shown.
   */
  image?: string;
  /** optional link, e.g. to the Instagram post */
  href?: string;
  /** placeholder shape only (pieces with images keep their own proportions) */
  shape?: "tall" | "square" | "wide";
};

export const studioIntro = {
  eyebrow: "V · Studio",
  title: "Poiesis Studio",
  body: "Poiesis is the Greek word for bringing something into being. This is where I make things with my hands instead of words — and behind every piece is a story.",
  handle: "@poiesis_studio",
};

// ✏️ Your pieces, in the order they appear on the wall.
// Titles and stories come from the captions on @poiesis_studio.
export const artworks: Artwork[] = [
  {
    title: "Lily Sonata",
    medium: "Oil",
    image: artViolinAndLilies,
    story:
      "A quiet echo of Beethoven. This is my own violin, resting on the open score after the last note has faded. The lilies lean in as if still listening, and the music lingers in the dark between them.",
  },
  {
    title: "Innocent Bond",
    medium: "Watercolor",
    image: artRabbitBetweenUs,
    story:
      "A duet of tender hearts and whispered trust, woven in the hush of childhood. Two sun hats bow together over something small and white, and the whole wide field falls quiet to let them keep it safe.",
  },
  {
    title: "Embers of Hope",
    medium: "Charcoal and white on cardboard",
    image: artTwoChildren,
    story:
      "Even in the dust, their eyes carry tomorrow. Drawn on plain cardboard, the most ordinary of grounds, two small faces turn upward toward a light we cannot see, and still they glow.",
  },
  {
    title: "Prisoner of Thought",
    medium: "Watercolor, in two panels",
    image: artUnderTheLamp,
    story:
      "No true despair dwells in this world, only souls imprisoned by their own thoughts. The lamp shines on, the bubbles drift past, and the only walls in the room are the ones she carries inside.",
  },
  {
    title: "Sea Wind",
    medium: "Oil on canvas",
    image: artSeaWind,
    story: "Some smiles stay bright even after the years blur. The wind lifts her hair, the sea-gray sky rolls on behind her, and the laugh holds still, exactly as it was.",
  },
  {
    title: "Frosted Flora",
    medium: "Watercolor and pastel",
    image: artRosesInGlass,
    story: "Roses in frosted glass, their stems crossing beneath the surface like quiet conversations. Some are still opening, some are already letting go, and all of them hold the light a little longer.",
  },
  {
    title: "Sunflowers at Dusk",
    medium: "Acrylic on canvas",
    image: artSunflowers,
    story: "Blooming is the softest form of resilience. Even after the sun has gone, they keep their faces turned toward where the light was, gentle and unbowed against the dark.",
  },
  {
    title: "Girl in Polka Dots",
    medium: "Charcoal and white on toned paper",
    image: artGirlInPolkaDots,
    story: "A steady, direct gaze framed by long, loose waves of hair. Most of this drawing is hair — and the patience it takes.",
  },
  {
    title: "Still Life with Wine Glass",
    medium: "Graphite",
    image: artStillLifeWineGlass,
    story: "A glass on a carved stand, cherries, a plum and two gourds on draped cloth — an exercise in how light falls across folds.",
  },
  {
    title: "Shadowed Harvest",
    medium: "Graphite",
    image: artApplesInFolds,
    story: "The fruit held weight, but the rose held memory. Among the folds of cloth the apple gleams and the pear sits heavy, while a dried rose waits in the shadows, keeping what the others have forgotten.",
  },
  {
    title: "Paired Stillness",
    medium: "Graphite",
    image: artTwoOnAPlate,
    story: "A simple companionship. A pear and an apple, side by side on a plain white plate, sharing one shadow and asking nothing more.",
  },
];

// ✏️ CONNECT
export const connectIntro = {
  eyebrow: "VI · Connect",
  title: "Come say hello",
  body: "I’m always glad to meet people building, writing or wondering about something. If you think I should know someone — or someone should know you — I’d love to make the introduction.",
  signoff: "Warmly, Lorna",
};

export const connectLinks = [
  { label: "Email", value: links.email, href: `mailto:${links.email}`, icon: "mail" },
  { label: "LinkedIn", value: "in/lorna-lin", href: links.linkedin, icon: "linkedin" },
  { label: "GitHub", value: "@lornnaalin-star", href: links.github, icon: "github" },
  {
    label: "The Meridian",
    value: links.meridian ? "readthemeridian.org" : "Launching soon",
    href: links.meridian, // empty = shown as "Soon", not clickable
    icon: "book",
  },
  { label: "Art · Instagram", value: "@poiesis_studio", href: links.instagram, icon: "instagram" },
] as const;

export const footer = {
  line: "Designed as a place to wander. Built with care in Philadelphia.",
};
