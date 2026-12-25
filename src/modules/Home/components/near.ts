/** The visitor starts to look around: scrolls, touches the page or uses the keyboard. */
const moved = () =>
  new Promise<void>((resolve) => {
    if (scrollY > 0) return resolve();
    const signs = ["scroll", "wheel", "touchstart", "pointerdown", "keydown"];
    const done = () => {
      signs.forEach((sign) => removeEventListener(sign, done));
      resolve();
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
