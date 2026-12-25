import type { Scene } from "./scene";
import { ask, startScene } from "./startScene";

// The background thread that draws the 3D objects, so the page itself never has to wait for them
const open = new Map<number, Scene>();

self.onmessage = ({ data }: MessageEvent) => {
  const { id, what, value } = data;
  if (what === "open") {
    try {
      open.set(id, startScene(data.name, data.canvas, value, (news) => self.postMessage({ id, news })));
    } catch {
      self.postMessage({ id, news: "failed" });
    }
    return;
  }
  const scene = open.get(id);
  if (!scene) return;
  ask(scene, what, value);
  if (what === "stop") open.delete(id);
};
