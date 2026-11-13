import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Global mouse tracker for responsive cursor interaction
const mouseState = {
  x: 0,
  y: 0,
  targetX: 0,
  targetY: 0
};

if (typeof window !== 'undefined') {
  window.addEventListener(
    'pointermove',
    (e) => {
      mouseState.targetX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseState.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
    },
    { passive: true }
  );
}

// 1. Drifting Spring Spores & Daylight Bioluminescent Pollen Field
const FreshSporeField = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const sporeCount = 480;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(sporeCount * 3);
    const cols = new Float32Array(sporeCount * 3);

    const mintBright = new THREE.Color('#6ee7b7');
    const springEmerald = new THREE.Color('#34d399');
    const paleMint = new THREE.Color('#a7f3d0');
    const tempCol = new THREE.Color();

    for (let i = 0; i < sporeCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 42;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 42;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 26 - 2;

      const r = Math.random();
      if (r < 0.45) {
        tempCol.copy(mintBright);
      } else if (r < 0.8) {
        tempCol.copy(springEmerald);
      } else {
        tempCol.copy(paleMint);
      }

      cols[i * 3] = tempCol.r;
      cols[i * 3 + 1] = tempCol.g;
      cols[i * 3 + 2] = tempCol.b;
    }

    return [pos, cols];
  }, [sporeCount]);

  useFrame((_state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.014;
      pointsRef.current.rotation.x += delta * 0.007;

      const posAttr = pointsRef.current.geometry.attributes.position;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < sporeCount; i++) {
        arr[i * 3 + 1] += delta * 0.15;
        if (arr[i * 3 + 1] > 21) {
          arr[i * 3 + 1] = -21;
        }
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        vertexColors
        transparent
        opacity={0.55}
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

// 2. Interactive Fresh Bio-Digital Cyber-Vines & Leaf Cells Mesh
const FreshCyberVinesMesh = () => {
  const groupRef = useRef<THREE.Group>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const cellsRef = useRef<THREE.Points>(null);
  const pulsesRef = useRef<THREE.Points>(null);

  const cellCount = 150;
  const maxDistance = 3.5;

  const [cellData, lineGeometry, pulseData] = useMemo(() => {
    const positions = new Float32Array(cellCount * 3);
    const basePositions = new Float32Array(cellCount * 3);
    const cellColors = new Float32Array(cellCount * 3);

    const mintGlow = new THREE.Color('#a7f3d0');
    const springMint = new THREE.Color('#6ee7b7');
    const freshLeaf = new THREE.Color('#34d399');

    for (let i = 0; i < cellCount; i++) {
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = Math.cbrt(Math.random()) * 8.8;

      const x = r * Math.sin(phi) * Math.cos(theta) * 1.5;
      const y = r * Math.sin(phi) * Math.sin(theta) * 1.2;
      const z = r * Math.cos(phi) * 0.95;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = y;
      basePositions[i * 3 + 2] = z;

      const p = Math.random();
      const c = p < 0.4 ? mintGlow : p < 0.75 ? springMint : freshLeaf;
      cellColors[i * 3] = c.r;
      cellColors[i * 3 + 1] = c.g;
      cellColors[i * 3 + 2] = c.b;
    }

    const lineIndices: number[] = [];
    for (let i = 0; i < cellCount; i++) {
      for (let j = i + 1; j < cellCount; j++) {
        const dx = positions[i * 3] - positions[j * 3];
        const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
        const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < maxDistance) {
          lineIndices.push(i, j);
        }
      }
    }

    const linePositions = new Float32Array(lineIndices.length * 3);
    for (let k = 0; k < lineIndices.length; k++) {
      const idx = lineIndices[k];
      linePositions[k * 3] = positions[idx * 3];
      linePositions[k * 3 + 1] = positions[idx * 3 + 1];
      linePositions[k * 3 + 2] = positions[idx * 3 + 2];
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

    // Daylight action potential pulses
    const pulseCount = 45;
    const pulsePos = new Float32Array(pulseCount * 3);
    const pulseMeta: { lineA: number; lineB: number; progress: number; speed: number }[] = [];

    const linePairCount = lineIndices.length / 2;
    for (let p = 0; p < pulseCount; p++) {
      const pairIdx = Math.floor(Math.random() * (linePairCount || 1));
      const a = lineIndices[pairIdx * 2] || 0;
      const b = lineIndices[pairIdx * 2 + 1] || 1;
      pulseMeta.push({
        lineA: a,
        lineB: b,
        progress: Math.random(),
        speed: 0.008 + Math.random() * 0.012
      });
      pulsePos[p * 3] = positions[a * 3];
      pulsePos[p * 3 + 1] = positions[a * 3 + 1];
      pulsePos[p * 3 + 2] = positions[a * 3 + 2];
    }

    return [
      { positions, basePositions, cellColors },
      { geom, lineIndices },
      { pulsePos, pulseMeta }
    ];
  }, [cellCount, maxDistance]);

  useFrame((state) => {
    mouseState.x = THREE.MathUtils.lerp(mouseState.x, mouseState.targetX, 0.06);
    mouseState.y = THREE.MathUtils.lerp(mouseState.y, mouseState.targetY, 0.06);

    const time = state.clock.getElapsedTime();

    // Biological blooming sway
    const pos = cellData.positions;
    const base = cellData.basePositions;
    for (let i = 0; i < cellCount; i++) {
      const offset = i * 0.38;
      const swayX = Math.sin(time * 0.9 + offset) * 0.38 + Math.sin(time * 1.5 + offset * 0.5) * 0.14;
      const swayY = Math.cos(time * 0.8 + offset * 1.1) * 0.32 + Math.cos(time * 1.3 + offset * 0.7) * 0.12;
      const swayZ = Math.sin(time * 0.7 + offset * 0.8) * 0.28;

      pos[i * 3] = base[i * 3] + swayX;
      pos[i * 3 + 1] = base[i * 3 + 1] + swayY;
      pos[i * 3 + 2] = base[i * 3 + 2] + swayZ;
    }

    if (cellsRef.current) {
      cellsRef.current.geometry.attributes.position.needsUpdate = true;
    }

    if (linesRef.current) {
      const linePosAttr = linesRef.current.geometry.attributes.position;
      const linePositions = linePosAttr.array as Float32Array;
      const indices = lineGeometry.lineIndices;

      for (let k = 0; k < indices.length; k++) {
        const idx = indices[k];
        linePositions[k * 3] = pos[idx * 3];
        linePositions[k * 3 + 1] = pos[idx * 3 + 1];
        linePositions[k * 3 + 2] = pos[idx * 3 + 2];
      }
      linePosAttr.needsUpdate = true;
    }

    if (pulsesRef.current) {
      const pulsePosAttr = pulsesRef.current.geometry.attributes.position;
      const pArr = pulsePosAttr.array as Float32Array;
      const meta = pulseData.pulseMeta;

      for (let p = 0; p < meta.length; p++) {
        const item = meta[p];
        item.progress += item.speed;
        if (item.progress > 1.0) {
          item.progress = 0;
          const pairIdx = Math.floor(Math.random() * (lineGeometry.lineIndices.length / 2 || 1));
          item.lineA = lineGeometry.lineIndices[pairIdx * 2] || 0;
          item.lineB = lineGeometry.lineIndices[pairIdx * 2 + 1] || 1;
        }

        const aX = pos[item.lineA * 3];
        const aY = pos[item.lineA * 3 + 1];
        const aZ = pos[item.lineA * 3 + 2];

        const bX = pos[item.lineB * 3];
        const bY = pos[item.lineB * 3 + 1];
        const bZ = pos[item.lineB * 3 + 2];

        pArr[p * 3] = aX + (bX - aX) * item.progress;
        pArr[p * 3 + 1] = aY + (bY - aY) * item.progress;
        pArr[p * 3 + 2] = aZ + (bZ - aZ) * item.progress;
      }
      pulsePosAttr.needsUpdate = true;
    }

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouseState.x * 0.38,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -mouseState.y * 0.28,
        0.05
      );
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        mouseState.x * 0.7,
        0.05
      );
      groupRef.current.position.y = Math.sin(time * 0.6) * 0.22 + mouseState.y * 0.45;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Spring Mint Cyber-Vine Threads */}
      <lineSegments ref={linesRef} geometry={lineGeometry.geom}>
        <lineBasicMaterial
          color="#34d399"
          transparent
          opacity={0.52}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {/* Bioluminescent Spring Mint Leaf Nodes */}
      <points ref={cellsRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[cellData.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[cellData.cellColors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.18}
          vertexColors
          transparent
          opacity={0.98}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Daylight Bioluminescent Sparks */}
      <points ref={pulsesRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[pulseData.pulsePos, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.28}
          color="#f0fdf4"
          transparent
          opacity={1.0}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  );
};

export const GlobalBioDigitalCanvasV6_2: React.FC = () => {
  return (
    <div className="absolute inset-0 w-full h-full pointer-events-none z-[-1] overflow-hidden bg-[#040a08]">
      {/* Spring Mint Daylight Bioluminescent Atmosphere */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(52,211,153,0.18)_0%,rgba(16,185,129,0.10)_45%,transparent_75%)] pointer-events-none" />
      <div className="absolute top-1/4 right-1/4 w-[750px] h-[750px] bg-emerald-400/12 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[650px] h-[650px] bg-teal-500/12 rounded-full blur-[190px] pointer-events-none" />

      {/* 3D WebGL Canvas fixed to viewport background */}
      <Canvas
        camera={{ position: [0, 0, 9.5], fov: 50 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance'
        }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.75} color="#064e3b" />
          <pointLight position={[6, 6, 6]} intensity={3.2} color="#6ee7b7" />
          <pointLight position={[-6, -4, 4]} intensity={2.4} color="#34d399" />
          <pointLight position={[0, 4, 8]} intensity={2.6} color="#a7f3d0" />

          {/* Fresh Spore & Pollen Field */}
          <FreshSporeField />

          {/* Daylight Cyber-Vines & Leaf Mesh */}
          <FreshCyberVinesMesh />
        </Suspense>
      </Canvas>

      {/* Fresh Deep Charcoal Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#040a08]/40 via-transparent to-[#040a08]/75 pointer-events-none" />
    </div>
  );
};

export default GlobalBioDigitalCanvasV6_2;
