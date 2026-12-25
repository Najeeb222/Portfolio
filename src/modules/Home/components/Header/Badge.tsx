"use client";

import { openScene } from "@components/Scene/openScene";
import { useEffect, useRef, useState } from "react";
import s from "./Header.module.css";

// How big the card is and how low it hangs, as parts of the hero's height
const places = {
  computer: { size: 0.6, strapLength: 0.5, anchor: "right" },
  phone: { size: 0.39, strapLength: 0.15, anchor: "center" },
  shortPhone: { size: 0.36, strapLength: 0.17, anchor: "center" },
  sideways: { size: 0.64, strapLength: 0.5, anchor: "right" },
} as const;

const upright = "(max-width: 860px) and (orientation: portrait), (max-width: 560px)";
const short = "(max-width: 560px) and (max-height: 740px) and (orientation: portrait)";
const low = "(orientation: landscape) and (max-height: 520px)";

const look = {
  frontImage: "/badge/front.webp",
  backImage: "/badge/back.webp",
  strapImage: "/badge/strap.webp",
  finish: "glossy",
  metal: "silver",
} as const;

/** Najeeb's name badge on a strap. It can be dragged, thrown and clicked to see the back. */
const Badge = () => {
  const box = useRef<HTMLDivElement>(null);
  const [flat, setFlat] = useState(false); // A picture, where 3D does not work

  useEffect(() => {
    const queries = [short, upright, low].map((query) => matchMedia(query));
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let waiting = true;
    const options = () => {
      const [isShort, isUpright, isLow] = queries.map((query) => query.matches);
      const place = isShort ? "shortPhone" : isUpright ? "phone" : isLow ? "sideways" : "computer";
      return { ...look, ...places[place], still, waiting };
    };
    // It is made ready behind the opening animation, and drops in when the first screen opens
    const badge = openScene("lanyard", box.current!, options(), () => setFlat(true));
    const update = () => badge.send("set", options());
    const playing = document.querySelector("[data-intro]")?.getAnimations() ?? [];
    const ends = playing.map((it) => Number(it.effect?.getComputedTiming().endTime) - Number(it.currentTime));
    const wait = setTimeout(
      () => {
        waiting = false;
        update();
      },
      Math.max(0, ...ends) - 450,
    );
    queries.forEach((query) => query.addEventListener("change", update));
    return () => {
      clearTimeout(wait);
      queries.forEach((query) => query.removeEventListener("change", update));
      badge.close();
    };
  }, []);

  if (flat) {
    return (
      <div className={s.flat}>
        <img src="/badge/front.webp" alt="Name badge of Najeeb Ullah, full stack and 3D web developer" />
      </div>
    );
  }

  return (
    <div
      ref={box}
      className={s.badge}
      role="img"
      aria-label="Name badge of Najeeb Ullah with his photo, hanging on a strap"
    />
  );
};

export default Badge;
