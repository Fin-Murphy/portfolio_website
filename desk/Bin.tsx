"use client";

import { Text } from "@react-three/drei";
import { createElement, useState } from "react";
import { ART } from "@/content/art";
import { ESSAYS } from "@/content/essays";
import { PROJECTS } from "@/content/projects";
import { artifactFor } from "./artifacts";
import Board from "./artifacts/Board";
import { FONT_BOLD, ORANGE } from "./artifacts/Paper";
import Paper from "./artifacts/Paper";
import Item from "./Item";
import { BIN, BIN_X, BIN_Z, restPose } from "./layout";
import { COUNTS, openBin, openReader, select, toggleZoom, useDesk, type BinId } from "./state";

const LABEL: Record<BinId, string> = { projects: "PROJECTS", art: "ART", essays: "ESSAYS" };

function excerpt(text: string, max = 300) {
  return text.length <= max ? text : `${text.slice(0, text.lastIndexOf(" ", max))} ...`;
}

// An open-topped box: floor and four walls.
function Box({ open, onClick }: { open: boolean; onClick: () => void }) {
  const [hover, setHover] = useState(false);
  const { w, d, h, wall } = BIN;
  const color = hover && !open ? "#7b8390" : "#5f6670";
  const walls: [number, number, number, number, number, number][] = [
    [0, wall / 2, 0, w, wall, d], // floor
    [0, h / 2, d / 2 - wall / 2, w, h, wall], // front
    [0, h / 2, -d / 2 + wall / 2, w, h, wall], // back
    [-w / 2 + wall / 2, h / 2, 0, wall, h, d], // left
    [w / 2 - wall / 2, h / 2, 0, wall, h, d], // right
  ];
  return (
    <group
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
        if (!open) document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        setHover(false);
        document.body.style.cursor = "";
      }}
    >
      {walls.map(([x, y, z, sx, sy, sz], i) => (
        <mesh key={i} position={[x, y, z]} castShadow receiveShadow>
          <boxGeometry args={[sx, sy, sz]} />
          <meshStandardMaterial color={color} roughness={0.7} metalness={0.1} />
        </mesh>
      ))}
    </group>
  );
}

export default function Bin({ id, reducedMotion }: { id: BinId; reducedMotion: boolean }) {
  const open = useDesk((s) => s.bin === id);
  const active = useDesk((s) => s.index[id]);
  const zoomed = useDesk((s) => s.zoomed);
  const n = COUNTS[id];

  const items = [];
  for (let i = 0; i < n; i++) {
    const isActive = open && i === active;
    const pose = restPose(id, i, active, n, open);
    // Clicking another item in an open bin steps to it; clicking any item in
    // a closed bin opens the bin.
    let child;
    let onClick: (() => void) | undefined = isActive ? undefined : () => select(id, i);
    let zoom = 0;
    if (id === "projects") {
      child = createElement(artifactFor(PROJECTS[i]), {
        item: PROJECTS[i],
        active: isActive,
        reducedMotion,
      });
    } else if (id === "essays") {
      const e = ESSAYS[i];
      const first = e.blocks.find((b) => b.kind === "p")?.text ?? "";
      child = (
        <Paper
          title={e.title}
          subtitle={e.date}
          body={excerpt(first)}
          link={{ label: "read", onClick: () => openReader(e.slug) }}
          active={isActive}
        />
      );
      if (isActive) onClick = () => openReader(e.slug);
    } else {
      // Only fetch scans near the one being looked at.
      const near = open && Math.abs(i - active) <= 2;
      child = <Board art={ART[i]} load={near} />;
      if (isActive) {
        onClick = toggleZoom;
        zoom = zoomed ? 0.9 : 0;
      }
    }

    items.push(
      <Item
        key={i}
        pose={pose}
        active={isActive}
        zoom={zoom}
        reducedMotion={reducedMotion}
        onClick={onClick}
      >
        {child}
      </Item>,
    );
  }

  return (
    <group>
      <group position={[BIN_X[id], 0, BIN_Z]}>
        <Box open={open} onClick={() => openBin(id)} />
        <Text
          font={FONT_BOLD}
          fontSize={0.2}
          letterSpacing={0.12}
          anchorX="center"
          anchorY="middle"
          position={[0, BIN.h / 2, BIN.d / 2 + 0.003]}
          color={open ? ORANGE : "#d9d4ca"}
        >
          {LABEL[id]}
        </Text>
      </group>
      {items}
    </group>
  );
}
