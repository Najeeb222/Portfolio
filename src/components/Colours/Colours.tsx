"use client";

import s from "./Colours.module.css";

const colours = ["yellow", "lime", "pink", "wine"] as const;

/** Four dots that change the colours of the whole website. Each one is a pair: a deep colour and a bright one. */
const Colours = ({ className = "" }: { className?: string }) => {
  const pick = (colour: string) => {
    document.documentElement.dataset.colour = colour;
    localStorage.setItem("colour", colour);
  };

  return (
    <div className={`${s.colours} ${className}`} role="group" aria-label="Colours of the website">
      {colours.map((colour) => (
        <button key={colour} type="button" className={s[colour]} onClick={() => pick(colour)} aria-label={`Use the ${colour} colours`} title={colour} />
      ))}
    </div>
  );
};

export default Colours;
