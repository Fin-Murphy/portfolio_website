"use client";

import { Text } from "@react-three/drei";
import { useMemo, useState } from "react";
import * as THREE from "three";
import { PAPER_H, PAPER_W } from "../layout";

export const FONT = "/fonts/GeistMono-Regular.ttf";
export const FONT_BOLD = "/fonts/GeistMono-SemiBold.ttf";
export const INK = "#1c1a17";
export const ORANGE = "#f97316";

const PAD = 0.08;
const TEXT_W = PAPER_W - PAD * 2;
const TOP = PAPER_H / 2 - PAD;
const Z = 0.004;

// A sheet curled very slightly along its width, shared by every paper.
function usePaperGeometry() {
  return useMemo(() => {
    const g = new THREE.PlaneGeometry(PAPER_W, PAPER_H, 24, 1);
    const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i) / (PAPER_W / 2);
      p.setZ(i, -0.025 * x * x);
    }
    g.computeVertexNormals();
    return g;
  }, []);
}

export type PaperProps = {
  title: string;
  subtitle?: string;
  body?: string;
  // Small list printed under the body, e.g. skills.
  listLabel?: string;
  list?: string[];
  link?: { label: string; onClick: () => void };
  active: boolean;
};

export default function Paper({ title, subtitle, body, listLabel, list, link, active }: PaperProps) {
  const geometry = usePaperGeometry();
  const [hoverLink, setHoverLink] = useState(false);

  return (
    <group>
      <mesh geometry={geometry} castShadow>
        <meshStandardMaterial
          color="#fbf8f1"
          emissive="#fbf8f1"
          emissiveIntensity={0.18}
          roughness={0.92}
          side={THREE.DoubleSide}
        />
      </mesh>

      <Text
        font={FONT_BOLD}
        fontSize={0.072}
        maxWidth={TEXT_W}
        lineHeight={1.1}
        anchorX="left"
        anchorY="top"
        position={[-TEXT_W / 2, TOP, Z]}
        color={INK}
      >
        {title}
      </Text>

      {subtitle && (
        <Text
          font={FONT}
          fontSize={0.036}
          maxWidth={TEXT_W}
          lineHeight={1.3}
          anchorX="left"
          anchorY="top"
          position={[-TEXT_W / 2, TOP - 0.12, Z]}
          color={ORANGE}
        >
          {subtitle}
        </Text>
      )}

      {body && (
        <Text
          font={FONT}
          fontSize={0.034}
          maxWidth={TEXT_W}
          lineHeight={1.45}
          anchorX="left"
          anchorY="top"
          position={[-TEXT_W / 2, TOP - 0.26, Z]}
          color={INK}
        >
          {body}
        </Text>
      )}

      {list && list.length > 0 && (
        <Text
          font={FONT}
          fontSize={0.032}
          maxWidth={TEXT_W}
          lineHeight={1.5}
          anchorX="left"
          anchorY="bottom"
          position={[-TEXT_W / 2, -PAPER_H / 2 + PAD + 0.11, Z]}
          color={INK}
          fillOpacity={0.75}
        >
          {`${listLabel ?? ""}${list.map((s) => `= ${s}`).join("\n")}`}
        </Text>
      )}

      {link && (
        <Text
          font={FONT_BOLD}
          fontSize={0.04}
          anchorX="left"
          anchorY="bottom"
          position={[-TEXT_W / 2, -PAPER_H / 2 + PAD, Z]}
          color={hoverLink ? ORANGE : INK}
          onClick={(e) => {
            if (!active) return;
            e.stopPropagation();
            link.onClick();
          }}
          onPointerOver={() => {
            if (!active) return;
            setHoverLink(true);
            document.body.style.cursor = "pointer";
          }}
          onPointerOut={() => {
            setHoverLink(false);
            document.body.style.cursor = "";
          }}
        >
          {`> ${link.label}`}
        </Text>
      )}
    </group>
  );
}
