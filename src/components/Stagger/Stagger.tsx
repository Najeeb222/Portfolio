"use client";

import { useInView } from "motion/react";
import { createElement, useRef } from "react";
import s from "./Stagger.module.css";

type Props = React.HTMLAttributes<HTMLElement> & {
  as?: "ul" | "ol" | "dl" | "div" | "form";
  look?: "rise" | "slide" | "pop";
};

/** Shows its children one after the other, the first time it is on the screen. */
const Stagger = ({ as = "ul", look = "rise", className = "", ...rest }: Props) => {
  const box = useRef<HTMLElement>(null);
  const seen = useInView(box, { once: true, margin: "0px 0px -10% 0px" });

  return createElement(as, { ...rest, ref: box, className: `${s[look]} ${className}`, "data-seen": seen });
};

export default Stagger;
