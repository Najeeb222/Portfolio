// The turns that mix the cube: around which axis, which layer, and which way. Played backwards, they solve it.
export const MIX = [
  [0, 1, 1],
  [1, 1, -1],
  [2, 1, 1],
  [1, -1, 1],
  [0, -1, -1],
  [2, -1, 1],
  [1, 0, 1],
  [0, 1, 1],
  [2, 1, -1],
  [1, 1, 1],
  [0, 0, -1],
  [2, 0, 1],
] as const;
export const TURNS = MIX.length;
