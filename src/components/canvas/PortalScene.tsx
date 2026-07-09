"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

const PARTICLE_COUNT = 700;

// Generated once at module load, outside the render/hook body — a static
// particle field, not something derived per-render.
function generateParticlePositions(count: number) {
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const radius = 3.2 + Math.random() * 3.5;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    arr[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    arr[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
    arr[i * 3 + 2] = radius * Math.cos(phi);
  }
  return arr;
}

const PARTICLE_POSITIONS = generateParticlePositions(PARTICLE_COUNT);

function ParticleField() {
  const ref = useRef<THREE.Points>(null);
  const count = PARTICLE_COUNT;
  const positions = PARTICLE_POSITIONS;

  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.03;
    ref.current.rotation.x += delta * 0.008;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.028}
        color="#8fb4ff"
        transparent
        opacity={0.55}
        sizeAttenuation
      />
    </points>
  );
}

function PortalCore({ pointer }: { pointer: React.RefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null);
  const inner = useRef<THREE.Mesh>(null);
  const outer = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (inner.current) {
      inner.current.rotation.y += delta * 0.18;
      inner.current.rotation.x += delta * 0.06;
    }
    if (outer.current) {
      outer.current.rotation.y -= delta * 0.09;
      outer.current.rotation.z += delta * 0.05;
    }
    if (ring.current) {
      ring.current.rotation.z = t * 0.15;
    }
    if (group.current && pointer.current) {
      const targetY = pointer.current.x * 0.35;
      const targetX = -pointer.current.y * 0.2;
      group.current.rotation.y += (targetY - group.current.rotation.y) * 0.04;
      group.current.rotation.x += (targetX - group.current.rotation.x) * 0.04;
    }
  });

  return (
    <group ref={group}>
      <mesh ref={outer}>
        <icosahedronGeometry args={[1.9, 1]} />
        <meshBasicMaterial color="#3e7bfa" wireframe transparent opacity={0.28} />
      </mesh>
      <mesh ref={inner}>
        <icosahedronGeometry args={[1.35, 2]} />
        <meshBasicMaterial color="#22d3ee" wireframe transparent opacity={0.4} />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2.3, 0, 0]}>
        <torusGeometry args={[2.45, 0.006, 8, 128]} />
        <meshBasicMaterial color="#b794f6" transparent opacity={0.55} />
      </mesh>
      <mesh rotation={[Math.PI / 2.3, Math.PI / 6, 0]}>
        <torusGeometry args={[2.7, 0.004, 8, 128]} />
        <meshBasicMaterial color="#7c4dff" transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

function Rig({ pointer }: { pointer: React.RefObject<{ x: number; y: number }> }) {
  const { camera } = useThree();
  useFrame(() => {
    if (!pointer.current) return;
    // eslint-disable-next-line react-hooks/immutability -- three.js camera is an imperative handle meant to be mutated in the render loop
    camera.position.x += (pointer.current.x * 0.4 - camera.position.x) * 0.03;
    camera.position.y += (-pointer.current.y * 0.25 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function PortalScene() {
  const pointer = useRef({ x: 0, y: 0 });

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const { innerWidth, innerHeight } = window;
    pointer.current.x = (e.clientX / innerWidth) * 2 - 1;
    pointer.current.y = (e.clientY / innerHeight) * 2 - 1;
  }

  return (
    <div
      className="absolute inset-0"
      onPointerMove={handlePointerMove}
      aria-hidden
    >
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
      >
        <Rig pointer={pointer} />
        <PortalCore pointer={pointer} />
        <ParticleField />
      </Canvas>
    </div>
  );
}
