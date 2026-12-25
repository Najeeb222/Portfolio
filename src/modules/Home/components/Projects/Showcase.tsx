"use client";

import { ArrowBackRounded, ArrowForwardRounded, ArrowOutwardRounded, CheckRounded } from "@components/icons";
import { motion, useInView } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Phone, Tech } from "@components/index";
import { imageOf, isFromMediLife, type Project } from "@constants/projects";
import { best, type Item, type Thing } from "./best";
import s from "./Showcase.module.css";

const count = best.length;
const wrap = (value: number) => ((value % count) + count) % count;
const isCalm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const CLOSING = 560; // As long as the lid needs to close, in milliseconds

/** The website on the laptop: a film, or its pages one after the other. */
const Screen = ({ item, playing }: { item: Item; playing: boolean }) => {
  const { project, film } = item;
  const video = useRef<HTMLVideoElement>(null);
  const [page, setPage] = useState(0);
  const pages = [1, ...project.gallery.map((shot) => shot.image)];

  useEffect(() => {
    if (!playing || isCalm()) {
      video.current?.pause();
      return;
    }
    video.current?.play().catch(() => {});
    if (film || pages.length < 2) return;
    const timer = setInterval(() => setPage((now) => (now + 1) % pages.length), 2400);
    return () => clearInterval(timer);
  }, [playing, film, pages.length]);

  if (film) {
    return (
      <video
        ref={video}
        src={`/films/${project.slug}.mp4`}
        poster={`/films/${project.slug}.webp`}
        muted
        loop
        playsInline
        preload="none"
        aria-label={`A short film of the ${project.name} website`}
      />
    );
  }
  return (
    <>
      <img src={imageOf(project, 1)} alt={`The ${project.name} website`} loading="lazy" draggable={false} />
      {playing &&
        pages
          .slice(1)
          .map((image, index) => (
            <img
              key={image}
              className={s.layer}
              data-on={page === index + 1}
              src={imageOf(project, image)}
              alt=""
              draggable={false}
            />
          ))}
    </>
  );
};

/** One object in front of the laptop. It can be pulled away and jumps back. */
const Loose = ({ thing, index, project }: { thing: Thing; index: number; project: Project }) => (
  <div
    className={s.thing}
    style={
      {
        "--x": thing.x,
        "--y": thing.y,
        "--n": index,
        "--turn": `${thing.turn ?? 0}deg`,
        width: thing.w ? `${thing.w}cqw` : undefined,
      } as React.CSSProperties
    }
  >
    <motion.div drag dragSnapToOrigin dragElastic={0.6} whileDrag={{ scale: 1.08 }} className={s.grab}>
      <div className={thing.spin ? s.spin : s.bob}>
        {thing.file && <img src={`/objects/${thing.file}.webp`} alt="" loading="lazy" draggable={false} />}
        {thing.node === "phone" ? (
          <Phone>
            <img src={imageOf(project, "phone")} alt="" loading="lazy" draggable={false} />
          </Phone>
        ) : (
          thing.node
        )}
      </div>
    </motion.div>
  </div>
);

/** A laptop that closes and opens again with the next project, and things that jump out of its screen. */
const Showcase = ({ onOpen }: { onOpen: (project: Project) => void }) => {
  const scene = useRef<HTMLDivElement>(null);
  const visible = useInView(scene, { amount: 0.4 });
  const [seen, setSeen] = useState(false);
  const [now, setNow] = useState(0); // The words and colours
  const [shown, setShown] = useState(0); // The laptop, which follows when its lid is closed
  const [closed, setClosed] = useState(false);
  const [touched, setTouched] = useState(false); // Once somebody takes over, it no longer moves by itself
  const dragged = useRef(false);
  const { project, points, dark, ...look } = best[now];

  if (visible && !seen) setSeen(true);
  const open = seen && !closed;

  const go = useCallback(
    (to: number) => {
      const next = wrap(to);
      if (next === now) return;
      setNow(next);
      if (isCalm()) setShown(next);
      else setClosed(true);
    },
    [now],
  );
  const take = (to: number) => {
    setTouched(true);
    go(to);
  };

  useEffect(() => {
    if (!closed) return;
    const change = setTimeout(() => setShown(now), CLOSING);
    const reopen = setTimeout(() => setClosed(false), CLOSING + 90);
    return () => {
      clearTimeout(change);
      clearTimeout(reopen);
    };
  }, [closed, now]);

  useEffect(() => {
    if (touched || !visible || isCalm()) return;
    const timer = setInterval(() => !document.hidden && go(now + 1), 6500);
    return () => clearInterval(timer);
  }, [touched, visible, go, now]);

  // The next objects are loaded before they are needed
  useEffect(() => {
    if (!seen) return;
    for (const by of [1, -1]) {
      const item = best[wrap(now + by)];
      item.things.forEach(({ file }) => file && (new Image().src = `/objects/${file}.webp`));
      new Image().src = item.film ? `/films/${item.project.slug}.webp` : imageOf(item.project, 1);
    }
  }, [seen, now]);

  const lean = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || !scene.current) return;
    const { left, top, width, height } = scene.current.getBoundingClientRect();
    scene.current.style.setProperty("--mx", String(((event.clientX - left) / width - 0.5).toFixed(3)));
    scene.current.style.setProperty("--my", String(((event.clientY - top) / height - 0.5).toFixed(3)));
  };

  return (
    <div
      className={`${s.panel} opens`}
      data-dark={dark}
      role="group"
      aria-label="My best projects"
      style={
        {
          "--back": look.back,
          "--front": look.front,
          "--brand": look.bright,
          "--on-brand": look.onBright,
        } as React.CSSProperties
      }
    >
      <i className={s.wash} key={`${project.slug}-colour`} aria-hidden="true" />
      <div className={s.words} key={project.slug} aria-live={touched ? "polite" : "off"}>
        <p className={s.kind}>{project.kind}</p>
        <h3>{project.name}</h3>
        <p className={s.summary}>{project.summary}</p>
        <ul className={s.points}>
          {points.map((point) => (
            <li key={point}>
              <CheckRounded /> {point}
            </li>
          ))}
          {isFromMediLife(project) && project.slug !== "medilife-global" && (
            <li>
              <CheckRounded /> Built at MediLife Global
            </li>
          )}
        </ul>
        <Tech names={project.tech.slice(0, 4)} onDark={dark} className={s.tech} />
        <div className={s.actions}>
          <a className="btn" href={project.url} target="_blank" rel="noreferrer">
            Visit website <ArrowOutwardRounded />
          </a>
          <button type="button" className="btn line" onClick={() => onOpen(project)}>
            See details
          </button>
        </div>
      </div>

      <div ref={scene} className={s.scene} data-open={open} onPointerMove={lean}>
        <motion.div
          className={s.laptop}
          onPointerDown={() => (dragged.current = false)}
          onPanStart={() => (dragged.current = true)}
          onPanEnd={(_, { offset }) => {
            if (Math.abs(offset.x) > 40 && Math.abs(offset.x) > Math.abs(offset.y)) take(now + (offset.x < 0 ? 1 : -1));
          }}
          onClick={() => !dragged.current && open && onOpen(project)}
        >
          <img
            className={s.body}
            src="/objects/laptop-body.webp"
            alt=""
            width={1210}
            height={1012}
            loading="lazy"
            draggable={false}
          />
          <div className={s.hinge}>
            <div className={s.lid}>
              <div className={s.screen}>
                <img src="/objects/laptop-front.webp" alt="" width={975} height={624} loading="lazy" draggable={false} />
                <div>
                  <Screen key={best[shown].project.slug} item={best[shown]} playing={open && visible} />
                  <i className={s.glass} aria-hidden="true" />
                </div>
              </div>
              <i className={s.rim} aria-hidden="true" />
              <div className={s.shell} aria-hidden="true">
                <img src="/objects/laptop-back.webp" alt="" width={975} height={624} loading="lazy" draggable={false} />
              </div>
            </div>
          </div>
        </motion.div>
        <div className={s.things} key={best[shown].project.slug} aria-hidden="true">
          {best[shown].things.map((thing, index) => (
            <Loose key={index} thing={thing} index={index} project={best[shown].project} />
          ))}
        </div>
      </div>

      <div className={s.steer}>
        <button type="button" className={s.arrow} onClick={() => take(now - 1)} aria-label="Previous project">
          <ArrowBackRounded />
        </button>
        <div className={s.thumbs}>
          {best.map((item, index) => (
            <button
              key={item.project.slug}
              type="button"
              aria-label={`Show ${item.project.name}`}
              aria-pressed={index === now}
              title={item.project.name}
              onClick={() => take(index)}
            >
              <img src={item.icon} alt="" loading="lazy" />
            </button>
          ))}
        </div>
        <button type="button" className={s.arrow} onClick={() => take(now + 1)} aria-label="Next project">
          <ArrowForwardRounded />
        </button>
      </div>
    </div>
  );
};

export default Showcase;
