import { WhatsApp } from "@components/icons";
import { getProject, type Project } from "@constants/projects";
import s from "./Showcase.module.css";

/** Something that jumps out of the screen. Places are counted from the middle of the screen, in parts of the scene. */
export type Thing = {
  x: number;
  y: number;
  w: number;
  turn?: number;
  spin?: boolean;
  file?: string; // In public/objects
  node?: React.ReactNode;
};

export type Item = {
  project: Project;
  points: string[];
  film?: boolean;
  icon: string; // The picture on the button of this project
  back: string;
  front: string;
  bright: string;
  onBright: string;
  dark?: boolean;
  things: Thing[];
};

const Receipt = () => (
  <span className={s.receipt}>
    <b>StoreMate</b>
    <span>Milk, 2 l</span>
    <span>Rice, 5 kg</span>
    <span>Olive oil</span>
    <span>Bread</span>
    <strong>Paid</strong>
  </span>
);

const Sent = () => (
  <span className={s.sent}>
    <WhatsApp /> Invoice sent
  </span>
);

const say = (text: string, lang: string, x: number, y: number, w = 0): Thing => ({
  x,
  y,
  w,
  node: (
    <span className={s.say} lang={lang}>
      {text}
    </span>
  ),
});

export const best: Item[] = [
  {
    slug: "verdura",
    points: [
      "A harvest that falls as you scroll",
      "Twelve fruits and vegetables to pick up in 3D",
      "Tap an ingredient and it drops into your bowl",
    ],
    icon: "/objects/small/avocado.webp",
    back: "#d3ee9c",
    front: "#17351f",
    bright: "#17351f",
    onBright: "#ffffff",
    things: [
      { file: "apple", x: -38, y: -19, w: 14, turn: -10 },
      { file: "avocado", x: 38, y: -17, w: 13, turn: 14 },
      { file: "banana", x: -36, y: 13, w: 19, turn: -6 },
      { file: "pumpkin", x: 36, y: 13, w: 20 },
      { file: "lemon", x: -13, y: -29, w: 10, turn: -20 },
      { file: "kiwi", x: 15, y: -30, w: 11, turn: 12 },
      { file: "pomegranate", x: 5, y: 25, w: 13 },
    ],
  },
  {
    slug: "aurum",
    film: true,
    points: ["Turn every jewel in 3D", "Change the metal with one tap", "Book a private visit"],
    icon: "/objects/small/ring.webp",
    back: "#3d0f1d",
    front: "#ffffff",
    bright: "#f0c987",
    onBright: "#2c0a14",
    dark: true,
    things: [
      { file: "ring", x: 32, y: 3, w: 34, turn: 8 },
      { file: "ring", x: -36, y: -18, w: 12, turn: -24 },
    ],
  },
  {
    slug: "medilife-global",
    points: [
      "Moved from WordPress to Next.js",
      "Five languages, with Arabic from right to left",
      "Its own admin area with roles and safe login",
    ],
    icon: "/objects/globe.svg",
    back: "#bfe6d8",
    front: "#0c3a33",
    bright: "#0c3a33",
    onBright: "#ffffff",
    things: [
      { x: 35, y: 8, w: 17, node: "phone" },
      say("Hello", "en", -36, -18),
      say("مرحبا", "ar", 27, -25),
      say("Bonjour", "fr", -39, 4),
      say("Здравствуйте", "ru", -27, 22),
      say("你好", "zh", -8, -29),
    ],
  },
  {
    slug: "car-workshop",
    points: ["One car followed for a whole day", "A wheel that comes apart in 3D", "Paint samples you can match"],
    icon: "/objects/small/wheel.webp",
    back: "#ff8b2c",
    front: "#1d1207",
    bright: "#1d1207",
    onBright: "#ffffff",
    things: [
      { file: "wheel", x: 32, y: 7, w: 33 },
      { file: "disc", x: -37, y: -17, w: 16, spin: true },
    ],
  },
  {
    slug: "dubai-property",
    film: true,
    points: ["See the home on any floor", "Scroll to walk through the rooms", "Works out the real cost in AED"],
    icon: "/objects/small/tower.webp",
    back: "#123f43",
    front: "#ffffff",
    bright: "#ffc06a",
    onBright: "#2a1703",
    dark: true,
    things: [{ file: "tower", x: 31, y: -4, w: 26 }],
  },
  {
    slug: "beauty-salon",
    points: [
      "Hands that guide you through the whole page",
      "Every fingernail holds a service and its prices",
      "The first visit, shown step by step",
    ],
    icon: "/objects/small/hand-hair.webp",
    back: "#f9c6cf",
    front: "#47121f",
    bright: "#47121f",
    onBright: "#ffffff",
    things: [
      { file: "hand-makeup", x: -35, y: 13, w: 33 },
      { file: "hand-dropper", x: 35, y: -13, w: 31 },
    ],
  },
  {
    slug: "storemate",
    points: [
      "Sales, stock and expenses in one place",
      "Several shops, each with its own staff",
      "Invoices sent on WhatsApp",
    ],
    icon: "/objects/receipt.svg",
    back: "#0b6b48",
    front: "#ffffff",
    bright: "#ffd84d",
    onBright: "#1c1a08",
    dark: true,
    things: [
      { x: 34, y: 1, w: 23, turn: 5, node: <Receipt /> },
      { x: -34, y: -20, w: 0, turn: -4, node: <Sent /> },
    ],
  },
  {
    slug: "lorris-frank",
    film: true,
    points: [
      "An opening film that follows your scroll",
      "Pick a mood and find your scent",
      "A map of where each note grows",
    ],
    icon: "/objects/small/bottle.webp",
    back: "#f6dfb4",
    front: "#38210a",
    bright: "#38210a",
    onBright: "#ffffff",
    things: [{ file: "bottle", x: -33, y: 3, w: 21, turn: -5 }],
  },
].map(({ slug, ...item }) => ({ ...item, project: getProject(slug)! }));
