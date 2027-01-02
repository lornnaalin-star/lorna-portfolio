import meridianLogo from "@/assets/meridian-logo.svg";
import pennImg from "@/assets/penn.webp";
import beliImg from "@/assets/beli.webp";
import wallStreetImg from "@/assets/wall-street.webp";
import senateImg from "@/assets/senate.webp";
// ✏️ Profile photo. To change it, replace src/assets/lorna-portrait.jpg
// (keep the same name), or import a different file here.
import portraitImg from "@/assets/lorna-portrait.jpg";
import meridianHomeImg from "@/assets/meridian-home.jpg";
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
    "Lorna Lin connects people, ideas and institutions across finance, policy, media and culture. University of Pennsylvania graduate, Class of 2026, Economics & Political Science.",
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
  { id: "daydream", label: "Intro" },
  { id: "rooms", label: "Rooms" },
  { id: "fields", label: "Fields" },
  { id: "marginalia", label: "Marginalia" },
  { id: "writing", label: "Projects" },
  { id: "connect", label: "Connect" },
  { id: "studio", label: "Studio" },
] as const;

// ✏️ HERO (Daydream)
export const hero = {
  eyebrow: ["Founder", "Connector", "Writer"],
  // The headline is split into three parts so the middle phrase
  // can be set in wine-red italic. Change any of the three.
  headline: {
    before: "I connect people and ideas",
    highlight: "across the rooms",
    after: "they rarely share.",
  },
  intro:
    "I’m Lorna Lin, a graduate of the University of Pennsylvania, where I studied economics and political science. I founded The Meridian to promote public thinking about how power, capital, and information shape the decisions institutions make.",
  primaryCta: { label: "Ask for an introduction", href: links.introduction },
  // Shows "Read The Meridian" once links.meridian is set; until then, points to your writing.
  secondaryCta: links.meridian
    ? { label: "Read The Meridian", href: links.meridian }
    : { label: "Read my writing", href: "#writing" },
  quote: {
    text: "The world is whole. It is our understanding of it that arrives in disciplines.",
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
    { label: "University", value: "University of Pennsylvania ’26 · Economics & Political Science" },
    { label: "Thinking about", value: "Why some institutions earn trust" },
    { label: "Building", value: "The Meridian" },
    { label: "Writing", value: "Bringing Love to Politics" },
  ],
};

// ✏️ ROOMS — the spaces you move through.
export type Room = {
  photo?: { src: string; alt: string };
  name: string;
  /** one-line descriptor shown under the name */
  tagline: string;
  /** short reflection — 1–2 sentences */
  reflection: string;
};

export const roomsIntro = {
  eyebrow: "II · Rooms",
  title: "The rooms I move through",
  body: "I gather perspective as I move between rooms. Each one changes what I notice in the next.",
};

export const rooms: Room[] = [
  {
    name: "Penn",
    photo: { src: pennImg, alt: "Lorna holding flowers at her Penn graduation" },
    tagline: "Economics & Political Science",
    reflection:
      "Studying economics and political science at Penn taught me to look for power in the rules of a system. Who gets to write them, and who has to live by them?",
  },
  {
    name: "U.S. Senate",
    photo: { src: senateImg, alt: "Lorna shaking hands in a U.S. Senate office" },
    tagline: "Press Intern\nSen. Chris Coons · Delaware",
    reflection:
      "As a press intern, I saw how much of a bill can disappear into a headline. I began to wonder whose perspective survives the edit.",
  },
  {
    name: "Wall Street",
    photo: { src: wallStreetImg, alt: "Group portrait beneath an American flag in a Wall Street lobby" },
    tagline: "Finance",
    reflection:
      "I went into finance to understand returns. My question came from nonprofit work. What keeps a good project alive after the first round of funding runs out?",
  },
];

export const practiceRooms = [
  {
    name: "Startups",
    photo: { src: beliImg, alt: "Lorna with Beli’s CEO" },
    reflection: "Meeting Beli’s CEO got me thinking about the difference between a rating and a recommendation. How does an app learn the difference between “This place is good” and “You’d love it”?",
  },
  {
    name: "Media",
    photo: { src: meridianLogo, alt: "The Meridian logo" },
    reflection: "I started The Meridian to promote public thinking. I want to follow founders long enough to see what becomes of the ideas they first described to us.",
  },
  {
    name: "Nonprofit work",
    reflection: "My nonprofit work began in high school. I learned that people can agree on a goal and still disagree about what social impact looks like. Who gets to decide what a community needs?",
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
  body: "Choose a field to see the question I’m following.",
};

export const fields: Field[] = [
  { name: "Institutions", question: "Can an institution be compassionate without becoming arbitrary?" },
  { name: "Markets", question: "What does a market know that a government cannot?" },
  { name: "Power", question: "Who benefits when a political question becomes a technical one?" },
  { name: "Ambition", question: "When did ambition become a substitute for imagination?" },
  { name: "Value", question: "What changes when the same hour of care is paid work in one home and a family duty in another?" },
];

// ✏️ WRITING — editorial archive. Replace placeholders as you publish.

// ✏️ WRITING — your essays now live as files in src/content/writing/*.md.
// Write and publish them at /admin (see README → "Writing editor").
export { posts, type Post } from "@/lib/posts";

export const writingIntro = {
  eyebrow: "IV · Writing",
  title: "Works in progress",
  body: "What I’m writing now: a book and a publication. Finished essays will appear here as they’re ready.",
};



// ✏️ THE MERIDIAN — shown as a feature card at the end of the Writing section.
export const meridianFeature = {
  label: "The publication",
  title: "The Meridian",
  body: "The Meridian is an independent editorial publication promoting public thinking across disciplines and cultures. Through journalism, founder stories, and industry reflection, we invite people to question assumptions, understand the institutions shaping their lives, and imagine what they could build or change.",
  // ✏️ The vision — shown as a short passage on the card.
  // ✏️ Your own motto for The Meridian.
  visionQuote: "Democracy lives in the light of public thinking.",
  vision:
    "In ancient Greece, paideia meant the shaping of citizens who could think for themselves. The Meridian carries that idea into the present: ideas argued clearly and honestly in the open, so that being informed is not a privilege but a habit.",
  linkLabel: "readthemeridian.org",
  // ✏️ Preview of The Meridian's homepage. Replace src/assets/meridian-home.jpg to update it.
  preview: meridianHomeImg,
};

// ✏️ STUDIO — your artwork (Poiesis Studio).
export type Artwork = {
  title: string;
  /** e.g. "Oil on canvas", "Watercolor", "Charcoal on paper" */
  medium?: string;
  year?: string;
  /** A short line shown under the title — e.g. the Instagram caption. */
  subtitle?: string;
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
  eyebrow: "VI · Studio",
  title: "Poiesis Studio",
  body: "Poiesis is the Greek word for bringing something into being. This is where I make things with my hands instead of words — and behind every piece is a story.",
  handle: "@poiesis_studio",
};

// ✏️ Your pieces, in the order they appear on the wall.
// Titles and stories come from the captions on @poiesis_studio.
export const artworks: Artwork[] = [
  {
    title: "Lily Sonata",
    subtitle: "A quiet echo of Beethoven.",
    medium: "Oil",
    image: artViolinAndLilies,
    story:
      "The hall has emptied, and my violin rests on the open score. White lilies lean in, still listening for the last note.",
  },
  {
    title: "Innocent Bond",
    subtitle: "A duet of tender hearts and whispered trust, woven in the hush of childhood.",
    medium: "Watercolor",
    image: artRabbitBetweenUs,
    story:
      "Two sun hats bow together over something small and white, and the whole wide field falls quiet to let them keep it safe.",
  },
  {
    title: "Embers of Hope",
    subtitle: "Even in the dust, their eyes carry tomorrow.",
    medium: "Charcoal and white on cardboard",
    image: artTwoChildren,
    story:
      "Two orphans sit side by side. One looks up, still waiting for morning; the other has already learned what the night can take. Between them, a small ember refuses to go out.",
  },
  {
    title: "Prisoner of Thought",
    subtitle: "No true despair dwells in this world, only souls imprisoned by their own thoughts.",
    medium: "Watercolor, in two panels",
    image: artUnderTheLamp,
    story:
      "The lamp shines on, the bubbles drift past, and the only walls in the room are the ones she carries inside.",
  },
  {
    title: "Sea Wind",
    subtitle: "Some smiles stay bright even after the years blur.",
    medium: "Oil on canvas",
    image: artSeaWind,
    story: "The wind lifts her hair, the sea-gray sky rolls on behind her, and the laugh holds still, exactly as it was.",
  },
  {
    title: "Frosted Flora",
    medium: "Watercolor and pastel",
    image: artRosesInGlass,
    story: "Roses in frosted glass, their stems crossing beneath the surface like quiet conversations. Some are still opening, some are already letting go, and all of them hold the light a little longer.",
  },
  {
    title: "Sunflowers at Dusk",
    subtitle: "Blooming is the softest form of resilience.",
    medium: "Acrylic on canvas",
    image: artSunflowers,
    story: "Even after the sun has gone, they keep their faces turned toward where the light was, gentle and unbowed against the dark.",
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
    subtitle: "The fruit held weight, but the rose held memory.",
    medium: "Graphite",
    image: artApplesInFolds,
    story: "Among the folds of cloth the apple gleams and the pear sits heavy, while a dried rose waits in the shadows, keeping what the others have forgotten.",
  },
  {
    title: "Paired Stillness",
    subtitle: "A simple companionship.",
    medium: "Graphite",
    image: artTwoOnAPlate,
    story: "A pear and an apple, side by side on a plain white plate, sharing one shadow and asking nothing more.",
  },
];

// ✏️ CONNECT
export const connectIntro = {
  callCta: { label: "Book a call", href: "https://calendly.com/lornnaalin/30min" },
  eyebrow: "V · Connect",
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

export const marginalia = [
  {
    title: "On introductions",
    text: "I love saying “you two should meet.” Lately I’ve been wondering about the third person, the one I don’t know well enough to think of. How much of what we call merit depends on coming to mind at the right moment?",
  },
  {
    title: "On changing our minds",
    text: "When a friend says, “I was wrong,” I often trust them a little more. What would it take for a government to say the same thing and earn the same response?",
  },
  {
    title: "On drawing a face",
    text: "When I draw a face, I’m tempted to make the second eye match the first. A few strokes and the face is more symmetrical, the likeness less true. How often do we lose sight of someone by trying to make them fit our idea of perfection?",
  },
  {
    title: "On knowledge and experience",
    text: "Now that AI can give millions of people an answer in seconds, is knowledge itself a good we can share, or must each of us arrive at it through our own experience and judgment?",
  },
];

export const roomStories = [
  {
    question: "What surprised you in Washington, D.C.?",
    program: { name: "Penn in Washington", url: "https://www.piw.sas.upenn.edu/" },
    paragraphs: [
      "Power is about people. I knew that in theory. During my time in Washington, D.C., I participated in Penn in Washington and worked as a press intern in Senator Chris Coons’s office. That’s when I realized how often I’d mistaken the argument I saw online for the whole story.",
      "Parties bring people with different interests together to win power. What interests me now is how much I miss when I let a party label stand in for a person. I can know exactly how someone voted and still have no idea what they were trying to protect.",
      "That’s why I think America’s diversity is one of its greatest diplomatic strengths. I want leaders from different regions and ethnic communities to have a real say in national policy. When policymakers in Washington, D.C., debate how to approach another country, I want people who know its languages, its history and its local disagreements at the table early enough to change the plan.",
    ],
  },
  {
    question: "What did Wall Street make you reconsider?",
    quote: { text: "Finance is a gun. Politics is knowing when to pull the trigger.", speaker: "Don Licio Lucchesi", source: "The Godfather Part III", year: 1990 },
    paragraphs: [
      "I went into finance to learn how capital earns a return. That might sound like a long way from the nonprofit work I began in high school. To me, it was the next question. If a program works, who pays for its second year? Its tenth?",
      "Moving between Washington, D.C., and Wall Street, I kept coming back to the question that analogy leaves open. Who gets to aim?",
      "I think social impact is a public responsibility, too. A legislature can make a promise it never funds. An investor can fund a project without ever asking the community what it needs. Lasting change takes both capital and political power, and I want the people who live with the outcome to have a say in how both are used.",
    ],
  },
  {
    question: "Why did you start The Meridian?",
    paragraphs: [
      "The part of a founder interview I’m most curious about happens a year later. If I asked the same questions again, how many of the answers would still be true?",
      "I wanted to bring what I learned in a Senate press office to the questions I had about startups. That’s why I started The Meridian. I want to cover a company the way a reporter covers a beat, returning as people leave, ideas change and the original plan comes apart. Sometimes the company survives by giving up the very idea that got it started.",
      "Is there a formula for building a successful company? I don’t know how we’d find one if we only interviewed the winners. I want to build a community where entrepreneurs can talk as openly about a business they closed as one they grew. That’s what promoting public thinking means to me.",
    ],
  },
  {
    question: "What draws you to entrepreneurship?",
    paragraphs: [
      "Many of the companies that shape our economy began as startups. What draws me to entrepreneurship is the moment before a company exists, when someone looks at a problem people have learned to live with and asks why they should have to.",
      "I’m an entrepreneur who builds across worlds. I still carry a question from my nonprofit work into every room I enter. Who gets to decide what a community needs?",
      "In politics, I learned to listen for whose voices carry weight. In finance, I learned to follow the money behind a promise. Working in media and marketing made me wonder how a story can reach millions and still miss the people it’s about.",
      "Art and fashion taught me to look twice. When I draw a portrait, I notice how someone holds their shoulders. Fashion makes me wonder how they want to be seen. I carry both questions into an interview. What do I see, and what would this person like me to understand?",
      "I founded *The Meridian* to promote public thinking across disciplines and cultures. My ambition is to turn ideas into institutions that outlast their founders. For The Meridian, I’ll know we’re getting there when people I’ve never met are carrying on a conversation I didn’t have to start.",
    ],
  },
];
