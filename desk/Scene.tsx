"use client";

import { ContactShadows, PerformanceMonitor, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { easing } from "maath";
import { Suspense, useEffect, useRef, useState } from "react";
import * as THREE from "three";
import Bin from "./Bin";
import { cameraPose, DESK } from "./layout";
import { BINS, setReady, useDesk } from "./state";

const FOV = 35;

function CameraRig({ reducedMotion }: { reducedMotion: boolean }) {
  const bin = useDesk((s) => s.bin);
  const { camera, size, invalidate } = useThree();
  const look = useRef(new THREE.Vector3());
  const placed = useRef(false);

  useEffect(() => invalidate(), [bin, size, invalidate]);

  useFrame((_, dt) => {
    const { pos, target } = cameraPose(bin, size.width / size.height, FOV);
    if (!placed.current || reducedMotion) {
      camera.position.set(...pos);
      look.current.set(...target);
      placed.current = true;
    } else {
      const a = easing.damp3(camera.position, pos, 0.45, dt);
      const b = easing.damp3(look.current, target, 0.45, dt);
      if (a || b) invalidate();
    }
    camera.lookAt(look.current);
  });
  return null;
}

// Mouse moves drive the artifact tilt, but in demand mode nothing renders
// unless asked, so wake the loop on pointer movement.
function WakeOnPointer() {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    const wake = () => invalidate();
    window.addEventListener("pointermove", wake);
    return () => window.removeEventListener("pointermove", wake);
  }, [invalidate]);
  return null;
}

// Mounted inside the Suspense boundary: fires once fonts and the first frame are in.
function Ready() {
  useFrame(() => setReady());
  return null;
}

function Desk({ shadows }: { shadows: boolean }) {
  return (
    <group>
      <RoundedBox
        args={[DESK.w, DESK.h, DESK.d]}
        radius={0.06}
        position={[0, -DESK.h / 2, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#7a5636" roughness={0.75} />
      </RoundedBox>
      {shadows && (
        <ContactShadows
          position={[0, 0.002, 0]}
          scale={[DESK.w, DESK.d]}
          resolution={512}
          blur={2.4}
          opacity={0.55}
          far={2.5}
          frames={1}
        />
      )}
    </group>
  );
}

export default function Scene({ reducedMotion }: { reducedMotion: boolean }) {
  const [dpr, setDpr] = useState(1.5);
  const [shadows, setShadows] = useState(true);

  return (
    <Canvas
      frameloop="demand"
      dpr={[1, dpr]}
      gl={{ antialias: true, alpha: true }}
      camera={{ fov: FOV, near: 0.1, far: 60, position: [0, 4, 8] }}
      style={{ touchAction: "none" }}
    >
      <PerformanceMonitor
        onDecline={() => {
          setDpr(1);
          setShadows(false);
        }}
      />
      <ambientLight intensity={0.55} />
      {/* Desk lamp: warm key from the upper left, cool dim fill from the right. */}
      <directionalLight position={[-4, 7, 5]} intensity={1.9} color="#ffe2b8" />
      <directionalLight position={[5, 3, 4]} intensity={0.45} color="#c9d8ff" />
      <CameraRig reducedMotion={reducedMotion} />
      <WakeOnPointer />
      <Suspense fallback={null}>
        <Desk shadows={shadows} />
        {BINS.map((id) => (
          <Bin key={id} id={id} reducedMotion={reducedMotion} />
        ))}
        <Ready />
      </Suspense>
    </Canvas>
  );
}
