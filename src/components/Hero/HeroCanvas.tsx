import { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface WavePoint {
  x: number;
  z: number;
  phase: number;
  amplitude: number;
  frequency: number;
}

function InteractiveWaveGrid({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const pointsRef = useRef<THREE.Points>(null);
  const timeRef = useRef(0);

  const gridSize = 32;
  const spacing = 0.55;
  const count = gridSize * gridSize;

  const { positions, meta } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const waveMeta: WavePoint[] = [];
    const half = (gridSize * spacing) / 2;

    let index = 0;
    for (let i = 0; i < gridSize; i++) {
      for (let j = 0; j < gridSize; j++) {
        const x = i * spacing - half;
        const z = j * spacing - half;
        const dist = Math.sqrt(x * x + z * z);

        pos[index * 3] = x;
        pos[index * 3 + 1] = 0;
        pos[index * 3 + 2] = z;

        waveMeta.push({
          x,
          z,
          phase: (i + j) * 0.35 + dist * 0.5,
          amplitude: 0.12 + (dist / (half * 1.4)) * 0.2,
          frequency: 1.2 + (dist / (half * 1.4)) * 1.5,
        });

        index++;
      }
    }
    return { positions: pos, meta: waveMeta };
  }, [count, gridSize, spacing]);

  useFrame((_, delta) => {
    if (!pointsRef.current) return;
    timeRef.current += delta * 0.9;
    const t = timeRef.current;
    const geom = pointsRef.current.geometry;
    const posAttr = geom.attributes.position;
    const posArray = posAttr.array as Float32Array;

    const mx = mouse.current.x * 6;
    const mz = mouse.current.y * 6;

    for (let i = 0; i < count; i++) {
      const p = meta[i];
      const dx = p.x - mx;
      const dz = p.z - mz;
      const mouseDist = Math.sqrt(dx * dx + dz * dz);
      const mouseInfluence = Math.max(0, 1 - mouseDist / 5.5) * 0.45;

      const y =
        Math.sin(t * p.frequency + p.phase) * p.amplitude +
        Math.cos(t * 1.8 + mouseDist * 1.2) * mouseInfluence;

      posArray[i * 3 + 1] = y;
    }

    posAttr.needsUpdate = true;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.065}
        color="#D6A66B"
        transparent
        opacity={0.65}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function SeismicRings() {
  const lineRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);
  const ringCount = 4;

  useFrame((_, delta) => {
    if (!lineRef.current) return;
    timeRef.current += delta * 0.6;
    const t = timeRef.current;

    lineRef.current.children.forEach((child, idx) => {
      const ring = child as THREE.Mesh;
      const progress = ((t * 0.4 + idx * 0.25) % 1);
      const scale = 0.5 + progress * 7.5;
      ring.scale.set(scale, scale, 1);
      const mat = ring.material as THREE.MeshBasicMaterial;
      mat.opacity = Math.max(0, (1 - progress) * 0.35);
    });
  });

  const rings = useMemo(() => {
    const geo = new THREE.RingGeometry(0.98, 1.0, 64);
    return Array.from({ length: ringCount }).map((_, i) => ({
      geo,
      color: i % 2 === 0 ? '#D6A66B' : '#7EAD91',
    }));
  }, [ringCount]);

  return (
    <group ref={lineRef} rotation={[-Math.PI / 2.3, 0, 0]} position={[0, -0.6, 0]}>
      {rings.map((r, i) => (
        <mesh key={i} geometry={r.geo}>
          <meshBasicMaterial
            color={r.color}
            transparent
            opacity={0}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}

export function HeroCanvas() {
  const mouse = useRef({ x: 0, y: 0 });
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setHasWebGL(false);
    } catch {
      setHasWebGL(false);
    }
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    mouse.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
  };

  if (!hasWebGL) {
    return (
      <div className="absolute inset-0 bg-radial from-amber-500/5 via-transparent to-transparent pointer-events-none" />
    );
  }

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-auto"
      onPointerMove={handlePointerMove}
      aria-hidden="true"
    >
      <Canvas
        camera={{ position: [0, 4.5, 7.5], fov: 42 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
      >
        <ambientLight intensity={0.4} />
        <InteractiveWaveGrid mouse={mouse} />
        <SeismicRings />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)] via-transparent to-[var(--bg)] pointer-events-none opacity-90" />
      <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg)] via-transparent to-[var(--bg)] pointer-events-none opacity-80" />
    </div>
  );
}
export default HeroCanvas;
