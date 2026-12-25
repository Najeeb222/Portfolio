"use client";

import { ArrowUpwardRounded } from "@components/icons";
import { useEffect, useRef, useState } from "react";
import s from "./ToTop.module.css";

/** The button makes room while the contact form or other buttons are under it. */
const isInTheWay = () =>
  [...document.querySelectorAll("#contact form, [data-buttons]")].some((item) => {
    const { top, bottom, right } = item.getBoundingClientRect();
    return top < innerHeight - 10 && bottom > innerHeight - 90 && right > innerWidth - 100;
  });

/** Floating button back to the top. Its edge shows how much of the page has been seen. */
const ToTop = () => {
  const button = useRef<HTMLAnchorElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const room = document.documentElement.scrollHeight - innerHeight;
      button.current?.style.setProperty("--seen", (scrollY / Math.max(1, room)).toFixed(4));
      setShown(scrollY > innerHeight * 0.8 && !isInTheWay());
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    addEventListener("scroll", onScroll, { passive: true });
    if (scrollY) onScroll();
    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <a ref={button} href="#home" className={s.top} data-shown={shown} aria-label="Back to top" title="Back to top">
      <svg viewBox="0 0 56 56" aria-hidden="true">
        <circle cx="28" cy="28" r="25" />
        <circle cx="28" cy="28" r="25" pathLength="1" />
      </svg>
      <ArrowUpwardRounded />
    </a>
  );
};

export default ToTop;
