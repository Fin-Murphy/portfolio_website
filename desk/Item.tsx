"use client";

import { useFrame } from "@react-three/fiber";
import { easing } from "maath";
import { useRef, useState, type ReactNode } from "react";
import * as THREE from "three";

type Pose = { pos: [number, number, number]; rot: [number, number, number]; scale: number };

type Props = {
  pose: Pose;
  active: boolean;
  // Extra pull toward the camera (art zoom).
  zoom?: number;
  reducedMotion: boolean;
  onClick?: () => void;
  children: ReactNode;
};

const euler = new THREE.Euler();

// Moves its children toward `pose` with damped springs. The first frame snaps,
// so the stack doesn't fly in from the origin on load.
export default function Item({ pose, active, zoom = 0, reducedMotion, onClick, children }: Props) {
  const ref = useRef<THREE.Group>(null);
  const placed = useRef(false);
  const [hover, setHover] = useState(false);

  useFrame((state, dt) => {
    const g = ref.current;
    if (!g) return;
    const lift = active && hover && !reducedMotion ? 0.04 : 0;
    const [x, y, z] = pose.pos;
    const target: [number, number, number] = [x, y + lift, z + zoom];
    // Active item leans a little toward the pointer (mouse only, no effect on touch).
    const tilt = active && !reducedMotion ? state.pointer : { x: 0, y: 0 };
    euler.set(pose.rot[0] - tilt.y * 0.08, pose.rot[1] + tilt.x * 0.12, pose.rot[2]);

    if (!placed.current || reducedMotion) {
      g.position.set(...target);
      g.rotation.copy(euler);
      g.scale.setScalar(pose.scale);
      placed.current = true;
      return;
    }
    // Run all three every frame; keep rendering while any is still settling.
    const a = easing.damp3(g.position, target, 0.28, dt);
    const b = easing.dampE(g.rotation, euler, 0.28, dt);
    const c = easing.damp3(g.scale, pose.scale, 0.28, dt);
    if (a || b || c) state.invalidate();
  });

  return (
    <group
      ref={ref}
      onClick={
        onClick &&
        ((e) => {
          e.stopPropagation();
          onClick();
        })
      }
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
        if (onClick) document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHover(false);
        document.body.style.cursor = "";
      }}
    >
      {children}
    </group>
  );
}
