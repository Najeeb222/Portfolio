import { startCube } from "./cube";
import { startLanyard } from "./lanyard";
import type { Scene, Tell } from "./scene";

const scenes = { cube: startCube, lanyard: startLanyard };
export type Name = keyof typeof scenes;
export type Options = { [N in Name]: Parameters<(typeof scenes)[N]>[1] };

export const startScene = (name: Name, canvas: HTMLCanvasElement, options: unknown, tell: Tell) =>
  scenes[name](canvas, options as never, tell) as Scene;

/** Every message is the name of something the scene can do, and one value for it. */
export const ask = (scene: Scene, what: string, value: unknown) =>
  (scene as unknown as Record<string, (value: unknown) => void>)[what](value);
