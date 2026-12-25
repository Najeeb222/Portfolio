"use client";

import { useLayoutEffect, useRef } from "react";
import s from "./Intro.module.css";

/**
 * First load: keys type the name on a black screen, then that screen shrinks into the keyboard of the hero.
 * It is only CSS, so it plays before the JavaScript is ready, and it only moves and fades, so it stays smooth
 * while the 3D badge is loading. The script just tells it where the keyboard is; without that, the screen is
 * lifted up instead.
 */
const Intro = () => {
  const screen = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const board = document.querySelector("[data-keyboard]")?.getBoundingClientRect();
    if (!board?.width || board.top > innerHeight || board.bottom < 0) return;
    const wide = board.width / innerWidth;
    const tall = board.height / innerHeight;
    const style = screen.current?.style;
    style?.setProperty("--to", `translate(${board.left}px, ${board.top}px) scale(${wide}, ${tall})`);
    style?.setProperty("--corner", `${20 / wide}px / ${20 / tall}px`); // 20px after the scaling
  }, []);

  return (
    <div ref={screen} className={s.screen} data-intro aria-hidden="true">
      <i className={s.dark} />
      <div className={s.word}>
        {[..."NAJEEB"].map((letter, index) => (
          <span key={index} className={s.key} style={{ "--i": index } as React.CSSProperties}>
            <b>
              <em>{letter}</em>
            </b>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Intro;
