"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import s from "./Title.module.css";

/** The title of a section. A solid block sweeps across and uncovers the words. */
const Title = ({ children }: { children: string }) => {
  const title = useRef<HTMLHeadingElement>(null);
  const seen = useInView(title, { once: true, margin: "0px 0px -14% 0px" });

  return (
    <h2 ref={title} className={s.title} data-seen={seen}>
      <span>{children}</span>
    </h2>
  );
};

export default Title;
