const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));

/**
 * On a fresh visit the browser skips the layout of the sections below the first screen (see .later in index.css).
 * This lays them out, one per frame. A click or key can jump to any of them, so then all are laid out at once.
 */
const layOut = async (atOnce: boolean) => {
  const page = document.documentElement;
  if (!("fresh" in page.dataset)) return;
  if (!atOnce) {
    for (const part of document.querySelectorAll<HTMLElement>(".later")) {
      part.dataset.open = "";
      await nextFrame();
    }
  }
  delete page.dataset.fresh;
};

/** The visitor starts to look around: scrolls, touches the page or uses the keyboard. */
const moved = () =>
  new Promise<void>((resolve) => {
    if (scrollY > 0) return resolve(layOut(true));
    const signs = ["scroll", "wheel", "touchstart", "pointerdown", "keydown"];
    const done = (event: Event) => {
      signs.forEach((sign) => removeEventListener(sign, done));
      const pressed = event.target instanceof Element && event.target.closest("a, button");
      resolve(layOut(event.type === "keydown" || !!pressed));
    };
    signs.forEach((sign) => addEventListener(sign, done, { passive: true }));
  });

let first: Promise<void> | null = null;

/**
 * Waits until a section is needed. Its words and pictures are already on the page; only its code waits, so the
 * first screen is ready sooner. Sections near the screen come first, the others follow one after the other.
 */
export const near = async (id: string, turn: number) => {
  if (typeof window === "undefined") return;
  await (first ??= moved());
  const section = document.getElementById(id);
  if (!section) return;
  await new Promise<void>((resolve) => {
    const watch = new IntersectionObserver(([entry]) => entry.isIntersecting && done(), { rootMargin: "150% 0px" });
    const wait = setTimeout(() => done(), turn * 600);
    const done = () => {
      watch.disconnect();
      clearTimeout(wait);
      resolve();
    };
    watch.observe(section);
  });
};
