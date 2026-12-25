/** What is printed on one sticker. */
export type Tile = {
  image?: string;
  white?: boolean; // Print the logo in white
  fill?: boolean; // The picture covers the sticker
  word?: string;
  path?: string; // An icon, drawn on 24 by 24
};
export type Side = { look: "white" | "deep" | "pale" | "bright"; tiles: Tile[] };

const SIZE = 256;

const load = (src: string) =>
  new Promise<HTMLImageElement | null>((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });

const makeCanvas = () => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = SIZE;
  return [canvas, canvas.getContext("2d")!] as const;
};

/** The brand colour mixed with a lot of white, the way light mixes. */
const paler = (colour: string) => {
  const [, pen] = makeCanvas();
  pen.fillStyle = colour;
  pen.fillRect(0, 0, 1, 1);
  const parts = [...pen.getImageData(0, 0, 1, 1).data.slice(0, 3)];
  return `rgb(${parts.map((part) => Math.round(255 * (((part / 255) ** 2.2 * 0.45 + 0.55) ** (1 / 2.2)))).join(" ")})`;
};

const print = async (tile: Tile, look: Side["look"], colour: string, font: string) => {
  const image = tile.image ? await load(tile.image) : null;
  const [canvas, pen] = makeCanvas();
  // Upside down, because that is how the 3D code reads pictures
  pen.translate(0, SIZE);
  pen.scale(1, -1);
  pen.fillStyle = colour;
  pen.fillRect(0, 0, SIZE, SIZE);
  const ink = look === "deep" ? "#ffffff" : "#17171a";
  if (image) {
    const room = tile.fill ? SIZE * 0.86 : SIZE * 0.56;
    const ratio = (image.naturalWidth || 1) / (image.naturalHeight || 1);
    const w = ratio > 1 ? room : room * ratio;
    const h = ratio > 1 ? room / ratio : room;
    const [own, ownPen] = makeCanvas();
    ownPen.drawImage(image, (SIZE - w) / 2, (SIZE - h) / 2, w, h);
    if (tile.white) {
      ownPen.globalCompositeOperation = "source-in";
      ownPen.fillStyle = "#ffffff";
      ownPen.fillRect(0, 0, SIZE, SIZE);
    }
    pen.drawImage(own, 0, 0);
  }
  if (tile.path) {
    pen.save();
    pen.translate(SIZE * 0.2, SIZE * 0.2);
    pen.scale((SIZE * 0.6) / 24, (SIZE * 0.6) / 24);
    pen.fillStyle = ink;
    pen.fill(new Path2D(tile.path), "evenodd");
    pen.restore();
  }
  if (tile.word) {
    pen.fillStyle = ink;
    pen.textAlign = "center";
    pen.textBaseline = "middle";
    let size = 150;
    do pen.font = `800 ${(size -= 4)}px ${font}`;
    while (pen.measureText(tile.word).width > SIZE * 0.78);
    pen.fillText(tile.word, SIZE / 2, SIZE * 0.53);
  }
  return createImageBitmap(canvas);
};

/** Prints all stickers in the colours that the page has now. */
export const printStickers = async (sides: Side[]) => {
  await document.fonts?.ready;
  const style = getComputedStyle(document.documentElement);
  const bright = style.getPropertyValue("--brand").trim();
  const colours = { white: "#ffffff", bright, deep: style.getPropertyValue("--panel").trim(), pale: paler(bright) };
  const font = getComputedStyle(document.body).fontFamily;
  return Promise.all(sides.flatMap(({ look, tiles }) => tiles.map((tile) => print(tile, look, colours[look], font))));
};
