"use client";

import { DarkModeRounded, LightModeRounded } from "@components/icons";
import s from "./ThemeToggle.module.css";

const ThemeToggle = () => {
  const toggle = () => {
    const page = document.documentElement;
    const next = page.dataset.theme === "dark" ? "light" : "dark";
    page.dataset.theme = next;
    localStorage.setItem("theme", next);
  };

  return (
    <button type="button" className={s.toggle} onClick={toggle} aria-label="Switch between light and dark colours">
      <LightModeRounded className={s.sun} />
      <DarkModeRounded className={s.moon} />
    </button>
  );
};

export default ThemeToggle;
