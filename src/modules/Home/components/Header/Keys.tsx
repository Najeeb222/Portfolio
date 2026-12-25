"use client";

import { useEffect, useRef, useState } from "react";
import { techLogos } from "@constants/tech";
import s from "./Keys.module.css";

// The two rows of the keyboard, and what each tool is for
const rows = [
  [
    ["Next.js", "fast websites"],
    ["React", "interfaces"],
    ["TypeScript", "safer code"],
    ["JavaScript", "movement"],
    ["Tailwind CSS", "styling"],
    ["Material UI", "ready parts"],
  ],
  [
    ["Three.js", "3D scenes"],
    ["GSAP", "animation"],
    ["Node.js", "servers"],
    ["MongoDB", "databases"],
    ["Firebase", "logins"],
    ["AWS S3", "files"],
  ],
];
const keys = rows.flat();
// Jumps around the keyboard, like somebody typing
const typing = [1, 6, 0, 8, 5, 2, 7, 9, 4, 11, 10, 3];

/** The tools I work with, as a small keyboard that types by itself. The space bar says what the key is. */
const Keys = () => {
  const board = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);
  const [held, setHeld] = useState<number | null>(null);
  const [down, setDown] = useState(true);
  const active = held ?? typing[step % typing.length];
  const [name, use] = keys[active];

  useEffect(() => {
    const watch = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.4 });
    watch.observe(board.current!);
    return () => watch.disconnect();
  }, []);

  // Press, let go, move to the next key
  useEffect(() => {
    if (!visible || held !== null || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const release = setTimeout(() => setDown(false), 1250);
    const next = setTimeout(() => {
      // Phones show one key less in each row, so those are left out there
      const buttons = board.current?.querySelectorAll("button");
      setStep((now) => {
        let to = now + 1;
        while (buttons && !buttons[typing[to % typing.length]].offsetParent && to < now + typing.length) to++;
        return to;
      });
      setDown(true);
    }, 1500);
    return () => {
      clearTimeout(release);
      clearTimeout(next);
    };
  }, [visible, held, step]);

  return (
    <div
      ref={board}
      className={s.board}
      data-keyboard
      role="group"
      aria-label="I work with"
      onPointerLeave={() => setHeld(null)}
    >
      {rows.map((row, r) => (
        <div key={r} className={s.row}>
          {row.map(([label], k) => {
            const index = r * rows[0].length + k;
            const logo = techLogos[label];
            return (
              <button
                key={label}
                type="button"
                className={s.key}
                data-down={index === active && (down || held !== null)}
                aria-label={label}
                onPointerEnter={(event) => event.pointerType === "mouse" && setHeld(index)}
                onFocus={() => setHeld(index)}
                onBlur={() => setHeld(null)}
                onClick={() => setHeld(index)}
              >
                <span>
                  <img src={`/icons/${logo.file}.svg`} alt="" width={28} height={28} />
                </span>
              </button>
            );
          })}
        </div>
      ))}
      <div className={s.space}>
        <span>
          <b>{name}</b> {use}
        </span>
      </div>
    </div>
  );
};

export default Keys;
