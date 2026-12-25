/** A mouse or finger on the canvas, in pixels from its top left corner. */
export type Point = { kind: "down" | "move" | "up" | "cancel" | "leave"; x: number; y: number; touch: boolean };

/** What a scene tells the page: it can be seen, it caught the pointer, it needs another cursor, or 3D does not work here. */
export type News = "ready" | "held" | "failed" | { cursor: string };

/** A 3D drawing. It knows nothing about the page, so it can run in a background thread. */
export type Scene = {
  size: (size: [width: number, height: number, ratio: number]) => void;
  seen: (seen: boolean) => void;
  point: (point: Point) => void;
  stop: () => void;
};

export type Tell = (news: News) => void;

/** A canvas for drawing textures, with or without a page. */
export const makeCanvas = () =>
  typeof document === "undefined"
    ? (new OffscreenCanvas(1, 1) as unknown as HTMLCanvasElement)
    : document.createElement("canvas");

const slow = typeof requestAnimationFrame === "undefined"; // Some browsers have no frames in the background
export const nextFrame = (draw: (now: number) => void): number =>
  slow ? Number(setTimeout(() => draw(performance.now()), 16)) : requestAnimationFrame(draw);
export const cancelFrame = (frame: number) => (slow ? clearTimeout(frame) : cancelAnimationFrame(frame));
