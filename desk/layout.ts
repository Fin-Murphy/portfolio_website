import type { BinId } from "./state";

// World units: an artifact is 1 wide x 1.3 tall. The desk top is at y = 0.

export const PAPER_W = 1;
export const PAPER_H = 1.3;

export const DESK = { w: 9.4, d: 4.8, h: 0.24 };

export const BIN = { w: 2.3, d: 1.2, h: 0.85, wall: 0.04 };
export const BIN_Z = -1.3;
export const BIN_X: Record<BinId, number> = { projects: -2.9, art: 0, essays: 2.9 };

// Where the active item floats, relative to its bin.
export const LIFT = { y: 1.55, z: 1.55 };

// Pose of item `offset` places from the active one in a bin of `n` items.
// offset 0 is lifted out of the bin; the rest stand upright inside it, fanned
// from front (next up) to back, with the next one half-raised.
export function restPose(
  bin: BinId,
  i: number,
  active: number,
  n: number,
  open: boolean,
): { pos: [number, number, number]; rot: [number, number, number]; scale: number } {
  const x = BIN_X[bin];
  const offset = i - active;
  if (open && offset === 0) {
    return { pos: [x, LIFT.y, BIN_Z + LIFT.z], rot: [-0.08, 0, 0], scale: 1 };
  }
  // Order inside the bin: upcoming items in front, already-seen ones behind them.
  // When the bin is open the active item is out, so everything shifts up a slot.
  const lifted = open ? 1 : 0;
  const slot = offset >= lifted ? offset - lifted : n - lifted + offset;
  const spacing = Math.min(0.09, (BIN.d - 0.25) / Math.max(1, n - 1));
  const z = BIN_Z + BIN.d / 2 - 0.12 - slot * spacing;
  // Deterministic jitter so the stack looks hand-filed, not machine-stacked.
  const j = Math.sin(i * 12.9898) * 43758.5453;
  const jitter = j - Math.floor(j) - 0.5;
  const raise = open && offset === 1 ? 0.28 : 0;
  return {
    pos: [x + jitter * 0.35, BIN.wall + PAPER_H / 2 * 0.82 + raise, z],
    rot: [-0.12, jitter * 0.12, jitter * 0.08],
    scale: 0.82,
  };
}

// Camera framing for an open bin. Backs off on narrow screens so the artifact
// fills ~85% of the width, and on short ones so it fills ~56% of the height.
export function cameraPose(bin: BinId, aspect: number, fovDeg: number) {
  const target: [number, number, number] = [BIN_X[bin], LIFT.y - 0.12, BIN_Z + LIFT.z];
  const half = ((fovDeg / 2) * Math.PI) / 180;
  const byHeight = PAPER_H / 0.56 / 2 / Math.tan(half);
  const byWidth = PAPER_W / 0.85 / 2 / (Math.tan(half) * aspect);
  const d = Math.max(byHeight, byWidth);
  // Look down at the desk from above-front.
  const dir = [0, 0.42, 1];
  const len = Math.hypot(dir[0], dir[1], dir[2]);
  const pos: [number, number, number] = [
    target[0] + (dir[0] / len) * d,
    target[1] + (dir[1] / len) * d,
    target[2] + (dir[2] / len) * d,
  ];
  return { pos, target };
}
