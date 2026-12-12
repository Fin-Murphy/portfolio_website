"use client";

import { useTexture } from "@react-three/drei";
import { Suspense } from "react";
import * as THREE from "three";
import type { Art } from "@/content/art";
import { PAPER_H, PAPER_W } from "../layout";

const MARGIN = 0.06;

function Scan({ art }: { art: Art }) {
  const tex = useTexture(art.src, (t) => {
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
  });
  // Fit the scan inside the board, keeping its aspect ratio.
  const maxW = PAPER_W - MARGIN * 2;
  const maxH = PAPER_H - MARGIN * 2;
  const s = Math.min(maxW / art.width, maxH / art.height);
  return (
    <mesh position={[0, 0, 0.006]}>
      <planeGeometry args={[art.width * s, art.height * s]} />
      <meshStandardMaterial map={tex} roughness={0.8} />
    </mesh>
  );
}

// A scan mounted on a dark board. The texture only loads once `load` is true,
// so the art bin doesn't fetch 29 images until someone looks at it.
export default function Board({ art, load }: { art: Art; load: boolean }) {
  return (
    <group>
      <mesh castShadow>
        <boxGeometry args={[PAPER_W, PAPER_H, 0.01]} />
        <meshStandardMaterial color="#26231f" roughness={0.9} />
      </mesh>
      {load && (
        <Suspense fallback={null}>
          <Scan art={art} />
        </Suspense>
      )}
    </group>
  );
}
