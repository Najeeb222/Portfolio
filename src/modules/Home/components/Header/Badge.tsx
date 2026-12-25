"use client";

import { openScene } from "@components/Scene/openScene";
import { useEffect, useRef, useState } from "react";
import s from "./Header.module.css";

// How big the card is and how low it hangs, as parts of the hero's height. The picture in the CSS uses the same numbers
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
  intro: false,
} as const;

/**
 * Najeeb's name badge on a strap. It can be dragged, thrown and clicked to see the back.
 * First a picture of it drops in and swings, which costs the browser nothing. The real one in 3D is started when
 * somebody moves the mouse or touches it, and takes over where the picture hangs.
 */
const Badge = () => {
  const box = useRef<HTMLDivElement>(null);
  const picture = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState<"picture" | "real" | "flat">("picture"); // Flat: 3D does not work here

  useEffect(() => {
    const queries = [short, upright, low].map((query) => matchMedia(query));
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const options = () => {
      const [isShort, isUpright, isLow] = queries.map((query) => query.matches);
      const place = isShort ? "shortPhone" : isUpright ? "phone" : isLow ? "sideways" : "computer";
      return { ...look, ...places[place], still };
    };

    const end = new AbortController();
    const { signal } = end;
    let badge: ReturnType<typeof openScene> | null = null;

    const start = (event: PointerEvent) => {
      if (badge) return;
      const drops = picture.current?.getAnimations().filter((it) => it.effect?.getComputedTiming().endTime !== Infinity);
      const landed = Promise.allSettled(drops?.map((it) => it.finished) ?? []);
      badge = openScene("lanyard", box.current!, options(), {
        onReady: () => void landed.then(() => !signal.aborted && setShown("real")),
        onFail: () => setShown("flat"),
        first: event,
      });
    };
    addEventListener("pointermove", (event) => event.pointerType === "mouse" && start(event), { signal, passive: true });
    box.current!.addEventListener("pointerdown", start, { signal });
    queries.forEach((query) => query.addEventListener("change", () => badge?.send("set", options()), { signal }));

    return () => {
      end.abort();
      badge?.close();
    };
  }, []);

  return (
    <div
      ref={box}
      className={s.badge}
      data-shown={shown}
      role="img"
      aria-label="Name badge of Najeeb Ullah, full stack and 3D web developer, with his photo, hanging on a strap"
    >
      <div ref={picture} className={s.hanging}>
        <picture>
          <source media={upright} srcSet="/badge/hanging-center.webp" />
          <img src="/badge/hanging.webp" alt="" fetchPriority="high" draggable={false} />
        </picture>
      </div>
    </div>
  );
};

export default Badge;
