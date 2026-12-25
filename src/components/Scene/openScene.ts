import type { News, Point, Tell } from "./scene";
import type { Name, Options } from "./startScene";

let worker: Worker | null = null;
let count = 0;
const listeners = new Map<number, Tell>();

const getWorker = () => {
  if (worker) return worker;
  worker = new Worker(new URL("./scenes.worker.ts", import.meta.url), { type: "module" });
  worker.onmessage = ({ data }) => listeners.get(data.id)?.(data.news);
  worker.onerror = () => listeners.forEach((tell) => tell("failed"));
  return worker;
};

type Extra = {
  onFail: () => void;
  onReady?: () => void; // The first picture is drawn
  first?: PointerEvent; // The mouse or finger that started it, so it can take hold of the object at once
};

/**
 * Puts a 3D scene into a box of the page. It is drawn in a background thread; only browsers that cannot do that
 * draw it here. The page sends it the size of the box, the pointer, and whether it can be seen.
 */
export const openScene = <N extends Name>(
  name: N,
  box: HTMLElement,
  options: Options[N],
  { onFail, onReady, first }: Extra,
) => {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  box.append(canvas);
  const end = new AbortController();
  let pressed: number | null = null;

  const hear = (news: News) => {
    if (news === "failed") {
      close();
      onFail();
    } else if (news === "ready") onReady?.();
    else if (news === "held") {
      if (pressed !== null) box.setPointerCapture(pressed);
    } else box.style.cursor = news.cursor;
  };

  let send: (what: string, value?: unknown, move?: Transferable[]) => void;
  const id = ++count;
  if (typeof Worker !== "undefined" && "transferControlToOffscreen" in canvas) {
    const thread = getWorker();
    const offscreen = canvas.transferControlToOffscreen();
    listeners.set(id, hear);
    thread.postMessage({ id, what: "open", name, canvas: offscreen, value: options }, [offscreen]);
    send = (what, value, move = []) => thread.postMessage({ id, what, value }, move);
  } else {
    const scene = import("./startScene").then(({ startScene, ask }) => {
      const it = startScene(name, canvas as HTMLCanvasElement, options, hear);
      return (what: string, value: unknown) => ask(it, what, value);
    });
    scene.catch(() => hear("failed"));
    send = (what, value) => void scene.then((it) => it(what, value)).catch(() => {});
  }

  const size = () =>
    send("size", [Math.max(1, box.clientWidth), Math.max(1, box.clientHeight), Math.min(devicePixelRatio || 1, 2)]);
  const measure = new ResizeObserver(size);
  measure.observe(box);
  const watch = new IntersectionObserver(([entry]) => send("seen", entry.isIntersecting));
  watch.observe(box);

  const point = (kind: Point["kind"]) => (event: PointerEvent) => {
    if (kind === "down") {
      if (event.button > 0) return;
      pressed = event.pointerId;
    } else if (kind !== "move") pressed = null;
    const { left, top } = box.getBoundingClientRect();
    const place = { x: event.clientX - left, y: event.clientY - top };
    send("point", { kind, ...place, touch: event.pointerType === "touch" } satisfies Point);
  };
  const kinds = { pointerdown: "down", pointermove: "move", pointerup: "up", pointercancel: "cancel", pointerleave: "leave" } as const;
  for (const [type, kind] of Object.entries(kinds)) {
    box.addEventListener(type, point(kind) as EventListener, { signal: end.signal });
  }
  if (first?.type === "pointerdown") {
    size(); // It must know where it hangs before it can be taken
    point("down")(first);
  }

  const close = () => {
    end.abort();
    measure.disconnect();
    watch.disconnect();
    send("stop");
    listeners.delete(id);
    canvas.remove();
    box.style.cursor = "";
  };
  return { send, close };
};
