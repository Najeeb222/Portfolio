"use client";

import { FileDownloadOutlined } from "@components/icons";
import { useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { Title } from "@components/index";
import { site } from "@constants/site";
import s from "./World.module.css";

// The planet is one picture. Every place on it has an angle, and the page rolls it there.
// The aeroplane has its own way: between the second and the third stop it flies over to Dubai.
const stops = [
  { name: "Home", angle: 0, plane: -42 },
  { name: "Study", angle: 91, plane: -27 },
  { name: "Work", angle: 181, plane: 27 },
  { name: "Projects", angle: 270, plane: 44 },
];
// Clouds hang beside the places, so they are never behind the words:
// the stop, the angle beside it (on a phone closer), how high, and which picture
const clouds = [
  [0, -37, -15, 0.5, 1],
  [0, 35, 17, 0.53, 2],
  [0, 54, 40, 0.47, 1],
  [1, 37, 16, 0.51, 1],
  [2, -36, -17, 0.46, 2],
  [2, 37, 15, 0.5, 2],
  [3, -34, -16, 0.46, 1],
  [3, 37, 17, 0.49, 1],
];
const LAST = stops.length - 1;
const TURN = (stops[LAST].angle * Math.PI) / 180;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (value: number) => {
  const x = clamp(value);
  return x * x * (3 - 2 * x);
};
/** From the scroll (0 to 1) to a stop (0 to 3). It rests at every stop for a while. */
const stopAt = (progress: number) => {
  const place = clamp((progress - 0.02) / 0.94) * LAST;
  const whole = Math.min(LAST - 1, Math.floor(place));
  return whole + smooth((place - whole - 0.17) / 0.66);
};
const between = (stop: number, what: "angle" | "plane") => {
  const whole = Math.min(LAST - 1, Math.floor(stop));
  return stops[whole][what] + (stops[whole + 1][what] - stops[whole][what]) * (stop - whole);
};

/** The time in both places, right now. */
const Now = () => {
  const [now, setNow] = useState<Date | null>(null); // Only known in the browser
  useEffect(() => {
    const tick = () => setNow(new Date());
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 5000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);
  const time = (zone: string) =>
    now
      ? new Intl.DateTimeFormat("en-GB", { timeZone: zone, hour: "2-digit", minute: "2-digit" }).format(now)
      : "--:--";
  return (
    <dl className={s.now}>
      <div>
        <dt>Pakistan</dt>
        <dd>{time("Asia/Karachi")}</dd>
      </div>
      <div>
        <dt>Dubai</dt>
        <dd>{time("Asia/Dubai")}</dd>
      </div>
    </dl>
  );
};

/** About me as a small planet: it rolls from place to place while the page scrolls, or when you pull it. */
const World = () => {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [stop, setStop] = useState(0);
  const [rolling, setRolling] = useState(false); // The night picture is only loaded when the planet starts to roll
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const soft = useSpring(scrollYProgress, { stiffness: 130, damping: 28, mass: 0.6 });

  const roll = (progress: number) => {
    const at = stopAt(progress);
    const style = stage.current?.style;
    style?.setProperty("--roll", `${-between(at, "angle")}deg`);
    style?.setProperty("--night", String(clamp(1 - Math.abs(at - 2) * 1.7)));
    style?.setProperty("--plane", `${between(at, "plane")}deg`);
    setStop(Math.round(at));
    if (at > 0) setRolling(true);
  };
  useMotionValueEvent(soft, "change", (progress) => {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) roll(progress);
  });

  /** How far the page scrolls while the planet turns. */
  const room = () => track.current!.offsetHeight - innerHeight;
  const go = (index: number) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return roll(0.02 + (0.94 * index) / LAST);
    const top = track.current!.getBoundingClientRect().top + scrollY;
    scrollTo({ top: top + room() * (0.02 + (0.94 * index) / LAST), behavior: "smooth" });
  };

  // Pulling the planet scrolls the page, so the words always belong to the place on top
  const hand = useRef({ x: 0, speed: 0, held: false, frame: 0 });
  const pull = (dx: number, planet: HTMLElement) => {
    const radius = planet.offsetWidth * 0.32;
    scrollBy({ top: (-dx / radius / TURN) * room(), behavior: "instant" });
  };
  const down = (event: React.PointerEvent<HTMLDivElement>) => {
    cancelAnimationFrame(hand.current.frame);
    hand.current = { x: event.clientX, speed: 0, held: true, frame: 0 };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const move = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!hand.current.held) return;
    const dx = event.clientX - hand.current.x;
    hand.current.x = event.clientX;
    hand.current.speed = dx;
    pull(dx, event.currentTarget);
  };
  const up = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!hand.current.held) return;
    hand.current.held = false;
    const planet = event.currentTarget;
    const slide = () => {
      hand.current.speed *= 0.93;
      if (Math.abs(hand.current.speed) < 0.4) return;
      pull(hand.current.speed, planet);
      hand.current.frame = requestAnimationFrame(slide);
    };
    slide();
  };
  useEffect(() => {
    const current = hand.current;
    return () => cancelAnimationFrame(current.frame);
  }, []);

  return (
    <div ref={track} className={s.track}>
      <div ref={stage} className={s.stage} data-stop={stop}>
        <div className={s.sky} aria-hidden="true">
          <i className={s.sun} />
          {clouds.map(([place, beside, close, high, picture]) => (
            <img
              key={`${place} ${beside}`}
              className={s.cloud}
              style={
                {
                  "--wide": `${stops[place].angle + beside}deg`,
                  "--close": `${stops[place].angle + close}deg`,
                  "--high": high,
                } as React.CSSProperties
              }
              src={`/world/cloud-${picture}.webp`}
              srcSet={`/world/cloud-${picture}-small.webp 220w, /world/cloud-${picture}.webp 520w`}
              sizes="(max-width: 700px) 80px, 200px"
              alt=""
              loading="lazy"
            />
          ))}
          <img
            className={s.plane}
            src="/world/plane.webp"
            srcSet="/world/plane-small.webp 220w, /world/plane.webp 560w"
            sizes="(max-width: 700px) 80px, 200px"
            alt=""
            loading="lazy"
          />
        </div>

        <div
          className={s.planet}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerCancel={up}
          role="img"
          aria-label="A small planet with the mountains of Swat, a university, Dubai and things from my projects"
        >
          {(rolling ? ["day", "night"] : ["day"]).map((light) => (
            <img
              key={light}
              className={s[light]}
              src={`/world/${light}.webp`}
              srcSet={`/world/${light}-small.webp 1000w, /world/${light}.webp 2000w`}
              sizes="(max-width: 700px) 400px, 1600px"
              alt=""
              loading="lazy"
              draggable={false}
            />
          ))}
        </div>

        <div className={s.texts}>
          <div className={s.text} data-on={stop === 0}>
            <Title>About me</Title>
            <p>I’m Najeeb, a full stack developer from Pakistan. Roll my little world and get to know me.</p>
          </div>
          <div className={s.text} data-on={stop === 1}>
            <h3>Computer science</h3>
            <p>That is my degree: a Bachelor of Science from the University of Swat.</p>
          </div>
          <div className={s.text} data-on={stop === 2}>
            <h3>I work for Dubai</h3>
            <p>Every day I look after the websites of a healthcare group there. I’m only one hour ahead.</p>
            <Now />
          </div>
          <div className={s.text} data-on={stop === 3}>
            <h3>27 projects so far</h3>
            <p>17 of them in 3D. I do the design, the code, the database and the hosting.</p>
            <a className="btn" href={site.resume} download>
              Download my resume <FileDownloadOutlined />
            </a>
          </div>
        </div>

        <div className={s.steer} role="group" aria-label="About me" data-buttons>
          {stops.map(({ name }, index) => (
            <button key={name} type="button" aria-pressed={stop === index} onClick={() => go(index)}>
              {name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default World;
