"use client";

import { calm } from "@components/Calm/Calm";
import { ShuffleRounded } from "@components/icons";
import { useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Tech, Title } from "@components/index";
import { TURNS } from "@components/Scene/moves";
import { openScene } from "@components/Scene/openScene";
import { techLogos } from "@constants/tech";
import s from "./Skills.module.css";
import { printStickers, type Side, type Tile } from "./stickers";

const logo = (name: string, white = false): Tile => ({ image: `/icons/${techLogos[name].file}.svg`, white });
const thing = (file: string): Tile => ({ image: `/objects/${file}.webp`, fill: true });
const word = (text: string): Tile => ({ word: text });
const icon = (path: string): Tile => ({ path });

const LOCK =
  "M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2ZM12 17c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2ZM15.1 8H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2Z";
const MAIL = "M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z";
const LIST = "M4 14h4v-4H4v4Zm0 5h4v-4H4v4ZM4 9h4V5H4v4Zm5 5h12v-4H9v4Zm0 5h12v-4H9v4ZM9 5v4h12V5H9Z";

const skills: { name: string; short: string; text: string; tech: string[]; side: Side }[] = [
  {
    name: "Frontend",
    short: "Frontend",
    text: "Fast pages that look right on every screen, from a small phone to a wide monitor.",
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Material UI"],
    side: {
      look: "white",
      tiles: [
        "Next.js",
        "React",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "Material UI",
        "React Query",
        "shadcn/ui",
        "Bootstrap",
      ].map((name) => logo(name)),
    },
  },
  {
    name: "3D and animation",
    short: "3D",
    text: "Real 3D in the browser, like this cube. Seventeen of my websites use it.",
    tech: ["Three.js", "GSAP", "Motion"],
    side: {
      look: "deep",
      tiles: [
        thing("apple"),
        logo("Three.js", true),
        thing("wheel"),
        logo("GSAP"),
        thing("ring"),
        logo("Motion", true),
        thing("avocado"),
        thing("bottle"),
        thing("tower"),
      ],
    },
  },
  {
    name: "Backend",
    short: "Backend",
    text: "Logins, databases, files and messages, with an admin area to run it all.",
    tech: ["Node.js", "Express", "MongoDB", "Firebase", "AWS S3"],
    side: {
      look: "pale",
      tiles: [
        logo("Node.js"),
        icon(LOCK),
        logo("MongoDB"),
        logo("Express"),
        logo("Firebase"),
        icon(MAIL),
        logo("AWS S3"),
        icon(LIST),
        logo("JWT login"),
      ],
    },
  },
  {
    name: "SEO and launch",
    short: "Launch",
    text: "Built so Google can read it, in as many languages as you need, and kept online by me.",
    tech: ["GitHub", "Vercel", "Hostinger", "Vitest"],
    side: {
      look: "bright",
      tiles: [
        logo("GitHub"),
        word("Hello"),
        logo("Vercel"),
        word("مرحبا"),
        logo("Git"),
        word("你好"),
        logo("Hostinger"),
        word("Привет"),
        logo("Vitest"),
      ],
    },
  },
];

const cap: Side = { look: "white", tiles: [..."NAJEEBDEV"].map(word) };
const sides = [...skills.map(({ side }) => side), cap, cap];

// Which part of the scroll belongs to what: first the cube solves itself, then every side has its turn
const SOLVED = 0.24;
const PART = (1 - SOLVED) / skills.length;
const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** A puzzle cube with my tools on it. It solves itself while the page scrolls and then shows one skill per side. */
const Skills = () => {
  const track = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const cube = useRef<ReturnType<typeof openScene> | null>(null);
  const [step, setStep] = useState(0); // 0 is the title, then one for every skill
  const [failed, setFailed] = useState(false);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  const follow = (at: number) => {
    let side = 0;
    for (let i = 1; i < skills.length; i++) side += clamp((at - (SOLVED + PART * i - 0.045)) / 0.09);
    cube.current?.send("show", [TURNS * (1 - clamp((at - 0.015) / (SOLVED - 0.04))), side]);
    setStep(at < SOLVED - 0.045 ? 0 : 1 + Math.round(side));
  };
  useMotionValueEvent(scrollYProgress, "change", (at) => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) follow(at);
  });

  // The cube is only made when the visitor comes near
  useEffect(() => {
    let gone = false;
    let print = 0;
    const paint = async () => {
      const now = ++print;
      const pictures = await printStickers(sides);
      if (now === print && !gone) cube.current?.send("print", pictures, pictures);
    };
    const theme = new MutationObserver(paint);
    const start = () => {
      const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
      cube.current = openScene("cube", box.current!, { still }, { onFail: () => setFailed(true) });
      theme.observe(document.documentElement, { attributeFilter: ["data-colour", "data-theme"] });
      paint().catch(() => setFailed(true));
      if (!still) follow(scrollYProgress.get());
    };
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watch.disconnect();
        start();
      },
      { rootMargin: "150% 0px" },
    );
    watch.observe(track.current!);
    return () => {
      gone = true;
      watch.disconnect();
      theme.disconnect();
      cube.current?.close();
      cube.current = null;
    };
  }, [scrollYProgress]);

  const go = (index: number) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cube.current?.send("show", [0, index]);
      setStep(index + 1);
      return;
    }
    const box = track.current!;
    const room = box.offsetHeight - innerHeight;
    const top = box.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + room * (SOLVED + PART * (index + 0.5)), behavior: "smooth" });
  };

  return (
    <section id="skills" className={s.skills}>
      <div ref={track} className={s.track}>
        <div className={s.stage}>
          {failed ? (
            <div className={s.scene}>
              <img src="/objects/cube.webp" alt="" />
            </div>
          ) : (
            <div
              ref={box}
              className={s.scene}
              role="img"
              aria-label="A puzzle cube with the logos of my tools. Drag to turn it."
            />
          )}

          <div className={s.texts}>
            <div className={s.text} data-on={step === 0}>
              <Title>My skills</Title>
              <p>Every website is a puzzle. Scroll, and watch me solve it.</p>
            </div>
            {skills.map(({ name, text, tech }, index) => (
              <div key={name} className={s.text} data-on={step === index + 1}>
                <h3>{name}</h3>
                <p>{text}</p>
                <Tech names={tech} className={s.tech} />
              </div>
            ))}
          </div>

          <button type="button" className={s.mix} onClick={() => cube.current?.send("mix")}>
            <ShuffleRounded /> <span>Mix it</span>
          </button>

          <div className={s.steer} role="group" aria-label="Skills" data-buttons>
            {skills.map(({ short, name }, index) => (
              <button
                key={short}
                type="button"
                aria-label={name}
                aria-pressed={step === index + 1}
                onClick={() => go(index)}
              >
                {short}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default calm(Skills);
