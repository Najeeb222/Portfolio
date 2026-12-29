"use client";

import { CloseRounded, MenuRounded } from "@components/icons";
import Image from "next/image";
import { useEffect, useState } from "react";
import Colours from "@components/Colours/Colours";
import ThemeToggle from "@components/ThemeToggle/ThemeToggle";
import { site } from "@constants/site";
import s from "./Navbar.module.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("");

  // Marks the section that crosses the middle of the screen
  useEffect(() => {
    const watcher = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setCurrent(entry.target.id)),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    document.querySelectorAll("section[id]").forEach((section) => watcher.observe(section));
    return () => watcher.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && close();
    const wide = matchMedia("(min-width: 861px)"); // The links are in the bar there, for example after turning a tablet
    document.body.style.overflow = "hidden";
    addEventListener("keydown", onKey);
    wide.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      removeEventListener("keydown", onKey);
      wide.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <header className={s.header} data-veil={current !== "" && current !== "home"}>
      {/* Lies over the page while the menu is open: a tap or a swipe beside the menu closes it */}
      <div
        className={s.shade}
        data-open={open}
        aria-hidden="true"
        onClick={() => setOpen(false)}
        onTouchMove={() => setOpen(false)}
        onWheel={() => setOpen(false)}
      />
      <div className={s.bar} data-open={open}>
        <a href="#home" className={s.brand} onClick={() => setOpen(false)}>
          <span>
            <Image src="/assets/images/najeeb.webp" alt="" width={88} height={88} />
          </span>
          {site.name}
        </a>

        <nav id="menu" className={s.links} aria-label="Main">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href.slice(1)}
              aria-current={item.href.endsWith(`#${current}`) ? "true" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <Colours className={s.dotsMenu} />
        </nav>

        <Colours className={s.dotsBar} />
        <ThemeToggle />
        <button
          type="button"
          className={s.menu}
          aria-expanded={open}
          aria-controls="menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <CloseRounded /> : <MenuRounded />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
