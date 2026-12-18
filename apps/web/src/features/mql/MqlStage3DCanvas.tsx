'use client';

import { ContactShadows, Float, Sparkles } from '@react-three/drei';
import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense, useCallback, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

export type MqlSceneVariant =
  | 'hero-hourglass'
  | 'problem-sphere'
  | 'engine-grid'
  | 'package-dashboard'
  | 'result-growth'
  | 'measure-analytics'
  | 'testimonial-orb'
  | 'cta-rocket'
  | 'faq-question';

export interface MqlStage3DCanvasProps {
  readonly variant: MqlSceneVariant;
  readonly scrollProgress: number;
  readonly reducedMotion: boolean;
  readonly isMobile: boolean;
  readonly onContextLost: () => void;
}

function GlassPedestal({ y = -1.25 }: { readonly y?: number }) {
  return (
    <group position={[0, y, 0]}>
      <mesh receiveShadow>
        <cylinderGeometry args={[1.45, 1.55, 0.14, 48]} />
        <meshPhysicalMaterial
          color="#dcebff"
          transmission={0.72}
          opacity={0.95}
          transparent
          roughness={0.14}
          ior={1.45}
          thickness={0.4}
          clearcoat={1}
        />
      </mesh>
      <mesh position={[0, 0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.38, 0.025, 16, 64]} />
        <meshStandardMaterial
          color="#64b5f6"
          emissive="#0878e8"
          emissiveIntensity={0.85}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
}

function FloatingGlassOrbs() {
  const positions: readonly [number, number, number, number][] = [
    [-1.45, 0.9, 0.25, 0.16],
    [1.45, 0.72, -0.2, 0.13],
    [-1.25, -0.55, 0.4, 0.11],
    [1.3, -0.65, 0.3, 0.14],
  ];

  return (
    <group>
      {positions.map(([x, y, z, radius], idx) => (
        <Float
          key={idx}
          speed={1.5 + idx * 0.25}
          floatIntensity={0.35}
          rotationIntensity={0.2}
        >
          <mesh position={[x, y, z]}>
            <sphereGeometry args={[radius, 24, 24]} />
            <meshPhysicalMaterial
              color="#ffffff"
              transmission={0.84}
              roughness={0.08}
              ior={1.42}
              thickness={0.35}
              clearcoat={1}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

function HeroHourglassMesh({
  scrollProgress,
  reducedMotion,
}: {
  readonly scrollProgress: number;
  readonly reducedMotion: boolean;
}) {
  const glassGroupRef = useRef<THREE.Group>(null);
  const orbitARef = useRef<THREE.Group>(null);
  const orbitBRef = useRef<THREE.Group>(null);
  const dropletRefs = useRef<(THREE.Mesh | null)[]>([]);

  const hourglassRadiusAt = (y: number): number => {
    const t = THREE.MathUtils.clamp((y + 1.06) / 2.12, 0, 1);
    const waist = 0.135;
    const bell = Math.pow(Math.abs(t - 0.5) * 2, 1.55);
    const flare = t > 0.5 ? 0.94 : 0.86;
    return waist + bell * flare;
  };

  const outerProfilePoints = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 44; i++) {
      const t = i / 44;
      const y = -1.06 + t * 2.12;
      const r = 0.135 + Math.pow(Math.abs(t - 0.5) * 2, 1.55) * (t > 0.5 ? 0.94 : 0.86);
      pts.push(new THREE.Vector2(r, y));
    }
    return pts;
  }, []);

  const upperLiquidPoints = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 20; i++) {
      const t = i / 20;
      const y = 0.04 + t * 0.52;
      const r = Math.max(0.06, hourglassRadiusAt(y) * 0.91);
      pts.push(new THREE.Vector2(r, y));
    }
    return pts;
  }, []);

  const risingCrownOrbs: readonly [number, number, number, number, boolean][] = useMemo(
    () => [
      [-0.78, 1.48, 0.18, 0.065, true],
      [-0.48, 1.62, -0.14, 0.075, false],
      [-0.18, 1.42, 0.28, 0.085, true],
      [0.14, 1.68, -0.1, 0.082, true],
      [0.44, 1.52, 0.22, 0.07, false],
      [0.74, 1.44, -0.12, 0.068, true],
      [-0.32, 1.24, -0.22, 0.052, false],
      [0.32, 1.26, 0.18, 0.058, true],
      [0.02, 1.32, 0.34, 0.048, false],
    ],
    [],
  );

  useFrame((state, delta) => {
    if (!glassGroupRef.current) return;

    const targetTiltX = reducedMotion ? 0.06 : 0.08 + scrollProgress * 0.15;
    glassGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      glassGroupRef.current.rotation.x,
      targetTiltX,
      0.08,
    );

    if (reducedMotion) return;

    glassGroupRef.current.rotation.y += delta * 0.24;
    if (orbitARef.current) {
      orbitARef.current.rotation.z += delta * 0.32;
    }
    if (orbitBRef.current) {
      orbitBRef.current.rotation.z -= delta * 0.26;
    }

    const elapsed = state.clock.elapsedTime;
    dropletRefs.current.forEach((drop, idx) => {
      if (!drop) return;
      const cycle = (elapsed * 0.72 + idx * 0.33) % 1;
      drop.position.y = -0.12 - cycle * 0.76;
      const s = 0.85 + Math.sin(cycle * Math.PI) * 0.25;
      drop.scale.setScalar(s);
    });
  });

  return (
    <group position={[0, -0.02, 0]} scale={0.94}>
      <group ref={glassGroupRef}>
        {/* Outer clear crystal hourglass vessel */}
        <mesh>
          <latheGeometry args={[outerProfilePoints, 56]} />
          <meshPhysicalMaterial
            color="#eef7ff"
            transmission={0.9}
            transparent
            opacity={0.96}
            roughness={0.05}
            ior={1.52}
            thickness={0.38}
            clearcoat={1}
            clearcoatRoughness={0.04}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Top & bottom crystal lip collars */}
        <mesh position={[0, 1.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.07, 0.036, 20, 64]} />
          <meshPhysicalMaterial
            color="#ffffff"
            transmission={0.72}
            roughness={0.08}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[0, -1.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.99, 0.028, 16, 64]} />
          <meshPhysicalMaterial
            color="#dcebff"
            transmission={0.68}
            roughness={0.12}
            clearcoat={1}
          />
        </mesh>

        {/* Glowing liquid pool inside upper chamber */}
        <mesh>
          <latheGeometry args={[upperLiquidPoints, 48]} />
          <meshPhysicalMaterial
            color="#0b7ef0"
            emissive="#0878e8"
            emissiveIntensity={0.48}
            transmission={0.42}
            transparent
            opacity={0.9}
            roughness={0.09}
            clearcoat={1}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh position={[0, 0.56, 0]}>
          <cylinderGeometry args={[0.63, 0.61, 0.035, 48]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0ea5e9"
            emissiveIntensity={0.55}
            roughness={0.12}
            metalness={0.15}
          />
        </mesh>

        {/* Slender blue water trickle at pinched neck */}
        <mesh position={[0, -0.06, 0]}>
          <cylinderGeometry args={[0.022, 0.009, 0.28, 16]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0ea5e9"
            emissiveIntensity={0.85}
          />
        </mesh>

        {/* Falling animated droplets */}
        {[-0.28, -0.52, -0.74].map((startY, idx) => (
          <mesh
            key={idx}
            ref={(el) => {
              dropletRefs.current[idx] = el;
            }}
            position={[0, startY, 0]}
          >
            <sphereGeometry args={[0.042, 16, 16]} />
            <meshStandardMaterial
              color="#0b7ef0"
              emissive="#38bdf8"
              emissiveIntensity={0.7}
              roughness={0.1}
            />
          </mesh>
        ))}

        {/* Luminous lower water reservoir */}
        <mesh position={[0, -0.94, 0]}>
          <cylinderGeometry args={[0.84, 0.88, 0.14, 48]} />
          <meshPhysicalMaterial
            color="#0b6ee6"
            emissive="#0878e8"
            emissiveIntensity={0.58}
            roughness={0.08}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[0, -0.87, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.82, 0.018, 14, 56]} />
          <meshStandardMaterial
            color="#7dd3fc"
            emissive="#38bdf8"
            emissiveIntensity={0.85}
          />
        </mesh>
      </group>

      {/* Two crossing orbital rings carrying glossy blue spheres */}
      <group rotation={[1.2, 0.34, 0.14]}>
        <group ref={orbitARef}>
          <mesh>
            <torusGeometry args={[1.38, 0.012, 14, 84]} />
            <meshStandardMaterial
              color="#93c5fd"
              emissive="#38bdf8"
              emissiveIntensity={0.72}
              transparent
              opacity={0.85}
            />
          </mesh>
          <mesh position={[1.38, 0, 0]}>
            <sphereGeometry args={[0.085, 24, 24]} />
            <meshStandardMaterial color="#1d8cf8" metalness={0.35} roughness={0.12} />
          </mesh>
          <mesh position={[-1.12, 0.8, 0]}>
            <sphereGeometry args={[0.068, 24, 24]} />
            <meshStandardMaterial color="#60a5fa" metalness={0.3} roughness={0.14} />
          </mesh>
        </group>
      </group>

      <group rotation={[-1.1, -0.38, -0.2]}>
        <group ref={orbitBRef}>
          <mesh>
            <torusGeometry args={[1.48, 0.011, 14, 84]} />
            <meshStandardMaterial
              color="#bfdbfe"
              emissive="#60a5fa"
              emissiveIntensity={0.62}
              transparent
              opacity={0.82}
            />
          </mesh>
          <mesh position={[-1.48, 0, 0]}>
            <sphereGeometry args={[0.08, 24, 24]} />
            <meshStandardMaterial color="#0b7ef0" metalness={0.38} roughness={0.12} />
          </mesh>
          <mesh position={[0.92, -1.16, 0]}>
            <sphereGeometry args={[0.062, 24, 24]} />
            <meshPhysicalMaterial color="#ffffff" transmission={0.8} roughness={0.08} />
          </mesh>
        </group>
      </group>

      {/* Crown of glossy blue & ice bubbles rising above top rim */}
      {risingCrownOrbs.map(([x, y, z, r, isBlue], idx) => (
        <Float
          key={idx}
          speed={reducedMotion ? 0 : 1.4 + (idx % 3) * 0.35}
          floatIntensity={reducedMotion ? 0 : 0.25}
          rotationIntensity={0}
        >
          <mesh position={[x, y, z]}>
            <sphereGeometry args={[r, 20, 20]} />
            {isBlue ? (
              <meshStandardMaterial
                color="#0b7ef0"
                emissive="#2563eb"
                emissiveIntensity={0.25}
                metalness={0.35}
                roughness={0.12}
              />
            ) : (
              <meshPhysicalMaterial
                color="#dbeafe"
                transmission={0.82}
                roughness={0.08}
                clearcoat={1}
              />
            )}
          </mesh>
        </Float>
      ))}

      <Sparkles
        count={24}
        scale={[2.2, 2.5, 1.8]}
        size={2.6}
        speed={reducedMotion ? 0 : 0.35}
        color="#60a5fa"
      />

      {/* Dual-tiered silver + glass circular pedestal */}
      <group position={[0, -1.12, 0]}>
        <mesh receiveShadow>
          <cylinderGeometry args={[1.24, 1.32, 0.14, 64]} />
          <meshPhysicalMaterial
            color="#e2eeff"
            metalness={0.42}
            roughness={0.2}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[0, 0.072, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.18, 0.02, 16, 64]} />
          <meshStandardMaterial
            color="#60a5fa"
            emissive="#0ea5e9"
            emissiveIntensity={0.8}
          />
        </mesh>
        <mesh position={[0, -0.11, 0]} receiveShadow>
          <cylinderGeometry args={[1.66, 1.72, 0.1, 64]} />
          <meshPhysicalMaterial
            color="#eef6ff"
            transmission={0.78}
            transparent
            opacity={0.94}
            roughness={0.12}
            clearcoat={1}
          />
        </mesh>
      </group>
    </group>
  );
}

function ProblemSphereMesh({
  scrollProgress,
  reducedMotion,
}: {
  readonly scrollProgress: number;
  readonly reducedMotion: boolean;
}) {
  const sphereGroupRef = useRef<THREE.Group>(null);
  const badgeRef = useRef<THREE.Mesh>(null);

  const crowd: readonly [number, number, number][] = useMemo(
    () => [
      [-0.32, -0.1, 0.15],
      [0.28, -0.18, 0.2],
      [0.02, 0.12, -0.16],
      [-0.22, 0.24, -0.05],
      [0.34, 0.18, -0.1],
      [0, -0.26, 0.28],
    ],
    [],
  );

  useFrame((state, delta) => {
    if (reducedMotion || !sphereGroupRef.current) return;
    sphereGroupRef.current.rotation.y += delta * 0.28;
    sphereGroupRef.current.rotation.x = THREE.MathUtils.lerp(
      sphereGroupRef.current.rotation.x,
      scrollProgress * 0.18,
      0.08,
    );
    if (badgeRef.current) {
      const s = 1 + Math.sin(state.clock.elapsedTime * 3.2) * 0.1;
      badgeRef.current.scale.setScalar(s);
    }
  });

  return (
    <group position={[0, 0.08, 0]}>
      <group ref={sphereGroupRef}>
        <mesh>
          <sphereGeometry args={[0.98, 40, 40]} />
          <meshPhysicalMaterial
            color="#dcebff"
            transmission={0.86}
            transparent
            opacity={0.92}
            roughness={0.07}
            ior={1.48}
            thickness={0.55}
            clearcoat={1}
          />
        </mesh>
        {crowd.map(([x, y, z], idx) => (
          <group key={idx} position={[x, y, z]}>
            <mesh position={[0, 0.12, 0]}>
              <sphereGeometry args={[0.08, 16, 16]} />
              <meshStandardMaterial color="#092c70" roughness={0.35} />
            </mesh>
            <mesh position={[0, -0.04, 0]}>
              <capsuleGeometry args={[0.07, 0.1, 8, 12]} />
              <meshStandardMaterial color="#0878e8" roughness={0.35} />
            </mesh>
          </group>
        ))}
      </group>
      <mesh ref={badgeRef} position={[0.95, 0.78, 0.35]}>
        <sphereGeometry args={[0.2, 24, 24]} />
        <meshStandardMaterial
          color="#ef4444"
          emissive="#dc2626"
          emissiveIntensity={0.65}
          roughness={0.25}
        />
      </mesh>
      <GlassPedestal y={-1.18} />
    </group>
  );
}

function EngineGridMesh({
  scrollProgress,
  reducedMotion,
}: {
  readonly scrollProgress: number;
  readonly reducedMotion: boolean;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const tiles: readonly [number, number, string][] = [
    [-0.58, 0.55, '#0878e8'],
    [0.58, 0.55, '#64b5f6'],
    [-0.58, -0.22, '#092c70'],
    [0.58, -0.22, '#0878e8'],
  ];

  useFrame((_, delta) => {
    if (reducedMotion || !rootRef.current) return;
    rootRef.current.rotation.y = THREE.MathUtils.lerp(
      rootRef.current.rotation.y,
      -0.18 + scrollProgress * 0.25,
      0.08,
    );
    void delta;
  });

  return (
    <group ref={rootRef} position={[0, 0.15, 0]}>
      {tiles.map(([x, y, color], idx) => (
        <Float key={idx} speed={1.8 + idx * 0.2} floatIntensity={0.22}>
          <group position={[x, y, 0]}>
            <mesh>
              <boxGeometry args={[0.95, 0.62, 0.12]} />
              <meshPhysicalMaterial
                color="#ffffff"
                transmission={0.74}
                transparent
                roughness={0.1}
                clearcoat={1}
              />
            </mesh>
            <mesh position={[0, 0, 0.09]}>
              <octahedronGeometry args={[0.16, 0]} />
              <meshStandardMaterial
                color={color}
                emissive={color}
                emissiveIntensity={0.45}
                roughness={0.25}
              />
            </mesh>
          </group>
        </Float>
      ))}
      <mesh position={[0, -0.82, 0.12]}>
        <boxGeometry args={[1.9, 0.36, 0.22]} />
        <meshStandardMaterial
          color="#0878e8"
          emissive="#0878e8"
          emissiveIntensity={0.65}
          roughness={0.2}
        />
      </mesh>
      <GlassPedestal y={-1.26} />
    </group>
  );
}

function PackageDashboardMesh({
  scrollProgress,
  reducedMotion,
}: {
  readonly scrollProgress: number;
  readonly reducedMotion: boolean;
}) {
  const cardRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (reducedMotion || !cardRef.current) return;
    cardRef.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 0.7) * 0.14 + scrollProgress * 0.18;
  });

  return (
    <group position={[0, 0.1, 0]}>
      <group ref={cardRef}>
        <mesh>
          <boxGeometry args={[2.15, 1.35, 0.1]} />
          <meshPhysicalMaterial
            color="#ffffff"
            transmission={0.78}
            transparent
            roughness={0.09}
            ior={1.45}
            thickness={0.4}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[-0.6, 0.1, 0.08]}>
          <boxGeometry args={[0.58, 0.72, 0.06]} />
          <meshStandardMaterial color="#dcebff" roughness={0.3} />
        </mesh>
        <mesh position={[0.35, 0.3, 0.08]}>
          <boxGeometry args={[0.92, 0.12, 0.04]} />
          <meshStandardMaterial color="#0878e8" roughness={0.25} />
        </mesh>
        <mesh position={[0.35, 0.04, 0.08]}>
          <boxGeometry args={[0.78, 0.1, 0.04]} />
          <meshStandardMaterial color="#64b5f6" roughness={0.3} />
        </mesh>
        <mesh position={[0.96, -0.45, 0.18]}>
          <sphereGeometry args={[0.2, 24, 24]} />
          <meshStandardMaterial
            color="#0878e8"
            emissive="#0878e8"
            emissiveIntensity={0.7}
          />
        </mesh>
      </group>
      <GlassPedestal y={-1.22} />
    </group>
  );
}

function ResultGrowthMesh({
  scrollProgress,
  reducedMotion,
}: {
  readonly scrollProgress: number;
  readonly reducedMotion: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const heights = [0.46, 0.7, 0.96, 1.24, 1.54];

  const arrowCurveGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.12, -0.58, 0.24),
      new THREE.Vector3(-0.35, -0.32, 0.24),
      new THREE.Vector3(0.32, 0.14, 0.24),
      new THREE.Vector3(0.9, 0.78, 0.24),
    ]);
    return new THREE.TubeGeometry(curve, 32, 0.065, 16, false);
  }, []);

  useEffect(() => {
    return () => {
      arrowCurveGeo.dispose();
    };
  }, [arrowCurveGeo]);

  useFrame(() => {
    if (reducedMotion || !groupRef.current) return;
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      -0.25 + scrollProgress * 0.22,
      0.08,
    );
  });

  return (
    <group ref={groupRef} position={[0, 0.05, 0]}>
      {heights.map((h, idx) => (
        <mesh key={idx} position={[-0.96 + idx * 0.48, -0.9 + h / 2, 0]}>
          <boxGeometry args={[0.32, h, 0.32]} />
          <meshPhysicalMaterial
            color="#64b5f6"
            transmission={0.55}
            transparent
            opacity={0.94}
            roughness={0.14}
            clearcoat={1}
          />
        </mesh>
      ))}
      <mesh geometry={arrowCurveGeo}>
        <meshStandardMaterial
          color="#0878e8"
          emissive="#0878e8"
          emissiveIntensity={0.55}
          roughness={0.22}
        />
      </mesh>
      <mesh position={[0.96, 0.88, 0.24]} rotation={[0, 0, -0.55]}>
        <coneGeometry args={[0.22, 0.48, 24]} />
        <meshStandardMaterial
          color="#0878e8"
          emissive="#0878e8"
          emissiveIntensity={0.65}
        />
      </mesh>
      <GlassPedestal y={-1.22} />
    </group>
  );
}

function MeasureAnalyticsMesh({
  scrollProgress,
  reducedMotion,
}: {
  readonly scrollProgress: number;
  readonly reducedMotion: boolean;
}) {
  const boardRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (reducedMotion || !boardRef.current) return;
    boardRef.current.rotation.y =
      Math.sin(state.clock.elapsedTime * 0.65) * 0.12 - scrollProgress * 0.18;
  });

  return (
    <group position={[0, 0.08, 0]}>
      <group ref={boardRef}>
        <mesh>
          <boxGeometry args={[2.25, 1.42, 0.1]} />
          <meshPhysicalMaterial
            color="#ffffff"
            transmission={0.78}
            transparent
            roughness={0.08}
            clearcoat={1}
          />
        </mesh>
        {[0.36, 0.56, 0.78, 1.0].map((h, i) => (
          <mesh key={i} position={[-0.78 + i * 0.28, -0.48 + h / 2, 0.08]}>
            <boxGeometry args={[0.16, h, 0.06]} />
            <meshStandardMaterial color={i > 1 ? '#0878e8' : '#64b5f6'} />
          </mesh>
        ))}
        <mesh position={[0.56, -0.05, 0.1]}>
          <torusGeometry args={[0.34, 0.075, 16, 48, Math.PI * 1.84]} />
          <meshStandardMaterial
            color="#0878e8"
            emissive="#0878e8"
            emissiveIntensity={0.55}
          />
        </mesh>
      </group>
      <GlassPedestal y={-1.22} />
    </group>
  );
}

function TestimonialOrbMesh({
  scrollProgress,
  reducedMotion,
}: {
  readonly scrollProgress: number;
  readonly reducedMotion: boolean;
}) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    if (reducedMotion || !ref.current) return;
    ref.current.rotation.y += delta * 0.25 + scrollProgress * 0.005;
    ref.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.08;
  });

  return (
    <group ref={ref}>
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[1.65, 1.12, 0.12]} />
        <meshPhysicalMaterial
          color="#edf5ff"
          transmission={0.82}
          transparent
          roughness={0.08}
          clearcoat={1}
        />
      </mesh>
      <mesh position={[0.55, 0.25, 0.35]}>
        <sphereGeometry args={[0.3, 32, 32]} />
        <meshPhysicalMaterial
          color="#64b5f6"
          transmission={0.75}
          roughness={0.1}
          clearcoat={1}
        />
      </mesh>
      <GlassPedestal y={-1.15} />
    </group>
  );
}

function CtaRocketMesh({
  scrollProgress,
  reducedMotion,
}: {
  readonly scrollProgress: number;
  readonly reducedMotion: boolean;
}) {
  const rocketRef = useRef<THREE.Group>(null);
  const cloudPuffs: readonly [number, number, number, number][] = [
    [-0.55, -0.98, 0.12, 0.34],
    [-0.22, -0.92, 0.25, 0.42],
    [0.18, -0.95, 0.22, 0.38],
    [0.54, -1.0, 0.08, 0.3],
    [-0.02, -1.02, -0.18, 0.44],
  ];

  useFrame((state, delta) => {
    if (reducedMotion || !rocketRef.current) return;
    rocketRef.current.position.y =
      0.24 + Math.sin(state.clock.elapsedTime * 2) * 0.1 - scrollProgress * 0.16;
    rocketRef.current.rotation.y += delta * 0.32;
  });

  return (
    <group>
      <group ref={rocketRef} rotation={[0, 0, -0.18]}>
        <mesh position={[0, 0.56, 0]}>
          <coneGeometry args={[0.36, 0.64, 32]} />
          <meshStandardMaterial color="#0878e8" roughness={0.2} metalness={0.25} />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <cylinderGeometry args={[0.36, 0.32, 0.72, 32]} />
          <meshPhysicalMaterial
            color="#ffffff"
            roughness={0.14}
            clearcoat={1}
            metalness={0.1}
          />
        </mesh>
        <mesh position={[-0.36, -0.28, 0]} rotation={[0, 0, 0.45]}>
          <boxGeometry args={[0.24, 0.36, 0.06]} />
          <meshStandardMaterial color="#0878e8" roughness={0.25} />
        </mesh>
        <mesh position={[0.36, -0.28, 0]} rotation={[0, 0, -0.45]}>
          <boxGeometry args={[0.24, 0.36, 0.06]} />
          <meshStandardMaterial color="#0878e8" roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.06, 0.32]}>
          <sphereGeometry args={[0.14, 24, 24]} />
          <meshStandardMaterial
            color="#64b5f6"
            emissive="#0878e8"
            emissiveIntensity={0.65}
          />
        </mesh>
        <mesh position={[0, -0.58, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.2, 0.44, 24]} />
          <meshStandardMaterial
            color="#fb923c"
            emissive="#f97316"
            emissiveIntensity={1.1}
          />
        </mesh>
      </group>
      {cloudPuffs.map(([cx, cy, cz, cr], idx) => (
        <mesh key={idx} position={[cx, cy, cz]}>
          <sphereGeometry args={[cr, 20, 20]} />
          <meshStandardMaterial color="#ffffff" roughness={0.65} />
        </mesh>
      ))}
      <GlassPedestal y={-1.18} />
    </group>
  );
}

function FaqQuestionMesh({
  scrollProgress,
  reducedMotion,
}: {
  readonly scrollProgress: number;
  readonly reducedMotion: boolean;
}) {
  const qRef = useRef<THREE.Group>(null);

  const questionGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.34, 0.56, 0),
      new THREE.Vector3(-0.04, 0.88, 0),
      new THREE.Vector3(0.36, 0.62, 0),
      new THREE.Vector3(0.24, 0.25, 0),
      new THREE.Vector3(0, 0.02, 0),
      new THREE.Vector3(0, -0.24, 0),
    ]);
    return new THREE.TubeGeometry(curve, 40, 0.14, 20, false);
  }, []);

  useEffect(() => {
    return () => {
      questionGeo.dispose();
    };
  }, [questionGeo]);

  useFrame((_, delta) => {
    if (reducedMotion || !qRef.current) return;
    qRef.current.rotation.y += delta * 0.32;
    qRef.current.rotation.x = THREE.MathUtils.lerp(
      qRef.current.rotation.x,
      scrollProgress * 0.15,
      0.08,
    );
  });

  return (
    <group position={[0, 0.08, 0]}>
      <group ref={qRef}>
        <mesh geometry={questionGeo}>
          <meshPhysicalMaterial
            color="#64b5f6"
            transmission={0.76}
            transparent
            roughness={0.09}
            ior={1.48}
            thickness={0.5}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[0, -0.56, 0]}>
          <sphereGeometry args={[0.15, 24, 24]} />
          <meshStandardMaterial
            color="#0878e8"
            emissive="#0878e8"
            emissiveIntensity={0.55}
          />
        </mesh>
      </group>
      <mesh rotation={[Math.PI / 2.3, 0.2, 0]}>
        <torusGeometry args={[0.98, 0.025, 16, 64]} />
        <meshStandardMaterial
          color="#64b5f6"
          emissive="#0878e8"
          emissiveIntensity={0.75}
        />
      </mesh>
      <GlassPedestal y={-1.15} />
    </group>
  );
}

function StageSceneContent({
  variant,
  scrollProgress,
  reducedMotion,
}: {
  readonly variant: MqlSceneVariant;
  readonly scrollProgress: number;
  readonly reducedMotion: boolean;
}) {
  return (
    <>
      <ambientLight intensity={0.95} />
      <hemisphereLight args={['#ffffff', '#dcebff', 0.85]} />
      <directionalLight position={[3, 4, 4]} intensity={1.4} color="#ffffff" />
      <directionalLight position={[-3, 2, -2]} intensity={0.6} color="#64b5f6" />

      <FloatingGlassOrbs />

      {variant === 'hero-hourglass' && (
        <HeroHourglassMesh
          scrollProgress={scrollProgress}
          reducedMotion={reducedMotion}
        />
      )}
      {variant === 'problem-sphere' && (
        <ProblemSphereMesh
          scrollProgress={scrollProgress}
          reducedMotion={reducedMotion}
        />
      )}
      {variant === 'engine-grid' && (
        <EngineGridMesh scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
      )}
      {variant === 'package-dashboard' && (
        <PackageDashboardMesh
          scrollProgress={scrollProgress}
          reducedMotion={reducedMotion}
        />
      )}
      {variant === 'result-growth' && (
        <ResultGrowthMesh scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
      )}
      {variant === 'measure-analytics' && (
        <MeasureAnalyticsMesh
          scrollProgress={scrollProgress}
          reducedMotion={reducedMotion}
        />
      )}
      {variant === 'testimonial-orb' && (
        <TestimonialOrbMesh
          scrollProgress={scrollProgress}
          reducedMotion={reducedMotion}
        />
      )}
      {variant === 'cta-rocket' && (
        <CtaRocketMesh scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
      )}
      {variant === 'faq-question' && (
        <FaqQuestionMesh scrollProgress={scrollProgress} reducedMotion={reducedMotion} />
      )}

      <ContactShadows
        position={[0, -1.26, 0]}
        opacity={0.28}
        scale={4.2}
        blur={2.2}
        far={2.5}
      />
    </>
  );
}

export function MqlStage3DCanvas({
  variant,
  scrollProgress,
  reducedMotion,
  isMobile,
  onContextLost,
}: MqlStage3DCanvasProps) {
  const handleCreated = useCallback(
    ({ gl }: { gl: THREE.WebGLRenderer }) => {
      const handleLost = (event: Event) => {
        event.preventDefault();
        onContextLost();
      };
      gl.domElement.addEventListener('webglcontextlost', handleLost, false);
    },
    [onContextLost],
  );

  return (
    <Canvas
      dpr={[1, isMobile ? 1.25 : 1.75]}
      camera={{ position: [0, 0.16, 4.35], fov: 38, near: 0.1, far: 25 }}
      gl={{
        antialias: !isMobile,
        alpha: true,
        powerPreference: isMobile ? 'low-power' : 'default',
      }}
      onCreated={handleCreated}
    >
      <Suspense fallback={null}>
        <StageSceneContent
          variant={variant}
          scrollProgress={scrollProgress}
          reducedMotion={reducedMotion}
        />
      </Suspense>
    </Canvas>
  );
}
