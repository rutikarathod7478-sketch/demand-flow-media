'use client';

import { ContactShadows, Float, Sparkles } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Suspense, useCallback, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';

export interface OrbitalNetworkCanvasProps {
  readonly targetStage: number;
  readonly reducedMotion: boolean;
  readonly isMobile: boolean;
  readonly onContextLost: () => void;
}

const NODE_COUNT = 16;
const FUNNEL_PARTICLE_COUNT = 12;

type Vec3Tuple = readonly [number, number, number];

function bellWeight(stage: number, center: number, width = 1.05): number {
  const dist = Math.abs(stage - center);
  if (dist >= width) return 0;
  const t = 1 - dist / width;
  return t * t * (3 - 2 * t);
}

/** Smooth continuous targets for the 16 persistent glass nodes across sections 0..8. */
function getStageTargetPosition(nodeIndex: number, stageIndex: number): Vec3Tuple {
  const angle = (nodeIndex / NODE_COUNT) * Math.PI * 2;
  const layer = nodeIndex % 3;

  switch (stageIndex) {
    case 0: {
      // Hero: Orbiting cleanly around the glass qualification funnel
      const r = 1.32 + layer * 0.34;
      return [
        Math.cos(angle) * r,
        Math.sin(angle * 2) * 0.45 + (layer - 1) * 0.36,
        Math.sin(angle) * r * 0.72,
      ];
    }
    case 1: {
      // The Problem: Disconnected & scattered outward around the sphere
      const spread = 1.85 + (nodeIndex % 4) * 0.42;
      return [
        Math.cos(angle * 1.7 + 0.8) * spread,
        Math.sin(angle * 2.3 + 1.1) * 1.38,
        Math.sin(angle * 1.3) * 0.9,
      ];
    }
    case 2: {
      // What We Do: Connected 2x2 engine lattice nodes
      const hubIdx = nodeIndex % 4;
      const hx = hubIdx % 2 === 0 ? -0.96 : 0.96;
      const hy = hubIdx < 2 ? 0.68 : -0.35;
      const subAngle = ((nodeIndex / 4) * Math.PI * 2) % (Math.PI * 2);
      return [
        hx + Math.cos(subAngle) * 0.36,
        hy + Math.sin(subAngle) * 0.3,
        (layer - 1) * 0.2,
      ];
    }
    case 3: {
      // What You Get: Peripheral frame around lead profile glass dashboard
      const col = nodeIndex % 2 === 0 ? -1.42 : 1.42;
      const row = ((nodeIndex % 8) - 3.5) * 0.34;
      return [col, row, (layer - 1) * 0.26];
    }
    case 4: {
      // The Result: Aligned above ascending 3D growth bars
      const bar = nodeIndex % 5;
      const heights = [-0.45, -0.15, 0.2, 0.58, 0.98];
      return [
        -0.96 + bar * 0.48,
        (heights[bar] ?? 0) + 0.3 + (layer - 1) * 0.22,
        (nodeIndex % 2 === 0 ? 1 : -1) * 0.32,
      ];
    }
    case 5: {
      // How We Measure: Perimeter framing transparent analytics screen
      return [Math.cos(angle) * 1.54, Math.sin(angle) * 1.08, (layer - 1) * 0.22];
    }
    case 6: {
      // Testimonial: Floating calmly around emergent glass quote panel
      return [Math.cos(angle) * 1.58, Math.sin(angle) * 0.96, -0.25 + layer * 0.24];
    }
    case 7: {
      // CTA: Sweeping upward around launching rocket plume
      const t = nodeIndex / (NODE_COUNT - 1);
      return [
        Math.cos(t * Math.PI * 4) * (1.1 - t * 0.52),
        -1.15 + t * 2.45,
        Math.sin(t * Math.PI * 4) * (1.1 - t * 0.52),
      ];
    }
    default: {
      // FAQ (Stage 8): Wide calm halo framing the giant 3D question mark
      return [Math.cos(angle) * 1.7, Math.sin(angle) * 1.2, -0.35 + (layer - 1) * 0.25];
    }
  }
}

function Continuous3DWorld({
  targetStage,
  reducedMotion,
  isMobile,
}: {
  readonly targetStage: number;
  readonly reducedMotion: boolean;
  readonly isMobile: boolean;
}) {
  const { camera, size, pointer } = useThree();
  const smoothedStageRef = useRef<number>(targetStage);

  const rootGroupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  // 9 distinct section sculptural groups
  const funnelGroupRef = useRef<THREE.Group>(null);
  const funnelParticlesRef = useRef<(THREE.Mesh | null)[]>([]);
  const problemGroupRef = useRef<THREE.Group>(null);
  const problemBadgeRef = useRef<THREE.Mesh>(null);
  const engineGroupRef = useRef<THREE.Group>(null);
  const profileGroupRef = useRef<THREE.Group>(null);
  const growthGroupRef = useRef<THREE.Group>(null);
  const analyticsGroupRef = useRef<THREE.Group>(null);
  const testimonialGroupRef = useRef<THREE.Group>(null);
  const rocketGroupRef = useRef<THREE.Group>(null);
  const rocketExhaustRef = useRef<THREE.Mesh>(null);
  const faqGroupRef = useRef<THREE.Group>(null);

  const nodeRefs = useRef<(THREE.Mesh | null)[]>([]);
  const nodePositions = useRef<THREE.Vector3[]>(
    Array.from({ length: NODE_COUNT }, (_, i) => {
      const [x, y, z] = getStageTargetPosition(i, 0);
      return new THREE.Vector3(x, y, z);
    }),
  );

  // Procedural geometries with proper lifecycle disposal
  const funnelGlassGeo = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    for (let i = 0; i <= 32; i++) {
      const t = i / 32;
      const y = (t - 0.5) * 2.15;
      // Wide upper intake cone tapering cleanly down into refined funnel throat + flared base
      const profile =
        t < 0.22
          ? 0.24 + (0.22 - t) * 1.1
          : 0.22 + Math.pow((t - 0.2) / 0.8, 1.35) * 0.78;
      pts.push(new THREE.Vector2(profile, y));
    }
    return new THREE.LatheGeometry(pts, 48);
  }, []);

  const linePairs = useMemo(() => {
    const pairs: [number, number][] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      pairs.push([i, (i + 1) % NODE_COUNT]);
      if (i % 2 === 0) {
        pairs.push([i, (i + 4) % NODE_COUNT]);
      }
    }
    return pairs;
  }, []);

  const { linesGeo, linesMat } = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(linePairs.length * 2 * 3);
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const mat = new THREE.LineBasicMaterial({
      color: '#0878e8',
      transparent: true,
      opacity: 0.38,
    });
    return { linesGeo: geo, linesMat: mat };
  }, [linePairs.length]);

  const growthArrowGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.08, 0.28, 0.22),
      new THREE.Vector3(-0.34, 0.52, 0.22),
      new THREE.Vector3(0.32, 0.96, 0.22),
      new THREE.Vector3(0.9, 1.62, 0.22),
    ]);
    return new THREE.TubeGeometry(curve, 32, 0.06, 16, false);
  }, []);

  const analyticsLineGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.82, -0.3, 0.08),
      new THREE.Vector3(-0.42, -0.08, 0.08),
      new THREE.Vector3(-0.08, 0.08, 0.08),
      new THREE.Vector3(0.28, 0.34, 0.08),
      new THREE.Vector3(0.74, 0.44, 0.08),
    ]);
    return new THREE.TubeGeometry(curve, 28, 0.032, 12, false);
  }, []);

  const faqQuestionGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.36, 0.62, 0),
      new THREE.Vector3(-0.02, 0.95, 0),
      new THREE.Vector3(0.4, 0.66, 0),
      new THREE.Vector3(0.26, 0.26, 0),
      new THREE.Vector3(0, 0.02, 0),
      new THREE.Vector3(0, -0.26, 0),
    ]);
    return new THREE.TubeGeometry(curve, 40, 0.16, 20, false);
  }, []);

  useEffect(() => {
    return () => {
      funnelGlassGeo.dispose();
      linesGeo.dispose();
      linesMat.dispose();
      growthArrowGeo.dispose();
      analyticsLineGeo.dispose();
      faqQuestionGeo.dispose();
    };
  }, [
    funnelGlassGeo,
    linesGeo,
    linesMat,
    growthArrowGeo,
    analyticsLineGeo,
    faqQuestionGeo,
  ]);

  const problemCrowd: readonly Vec3Tuple[] = useMemo(
    () => [
      [-0.36, -0.1, 0.16],
      [0.3, -0.2, 0.22],
      [0.02, 0.14, -0.18],
      [-0.24, 0.28, -0.06],
      [0.36, 0.2, -0.12],
      [0, -0.28, 0.3],
    ],
    [],
  );

  const rocketClouds: readonly [number, number, number, number][] = useMemo(
    () => [
      [-0.62, -1.04, 0.14, 0.36],
      [-0.24, -0.96, 0.28, 0.45],
      [0.2, -0.98, 0.24, 0.4],
      [0.58, -1.04, 0.1, 0.32],
      [0, -1.06, -0.2, 0.46],
    ],
    [],
  );

  useFrame((state, delta) => {
    const clampedTarget = Math.max(0, Math.min(8, targetStage));
    const s = reducedMotion
      ? clampedTarget
      : THREE.MathUtils.lerp(
          smoothedStageRef.current,
          clampedTarget,
          Math.min(1, delta * 5.2),
        );
    smoothedStageRef.current = s;

    const isWide = size.width >= 900;
    const baseOffsetX = isWide ? 1.46 : 0;

    // Smooth camera depth flight + subtle pointer parallax across vertical scroll
    const camTargetX = reducedMotion ? 0 : Math.sin(s * 0.72) * 0.26 + pointer.x * 0.24;
    const camTargetY = reducedMotion
      ? 0.15
      : 0.16 + Math.cos(s * 0.58) * 0.16 + pointer.y * 0.15;
    const camTargetZ = reducedMotion ? 4.6 : 4.65 - Math.sin(s * 0.45) * 0.34;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, camTargetX, 0.07);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, camTargetY, 0.07);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, camTargetZ, 0.07);
    camera.lookAt(baseOffsetX * 0.38, 0, 0);

    if (rootGroupRef.current) {
      rootGroupRef.current.position.x = THREE.MathUtils.lerp(
        rootGroupRef.current.position.x,
        baseOffsetX,
        0.1,
      );
      if (!reducedMotion) {
        rootGroupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.05;
      }
    }

    if (!reducedMotion) {
      if (ring1Ref.current) ring1Ref.current.rotation.z += delta * 0.22;
      if (ring2Ref.current) ring2Ref.current.rotation.x += delta * 0.16;
    }

    // Update persistent 16 orbital glass nodes & connecting beams
    const idxA = Math.floor(s);
    const idxB = Math.min(8, idxA + 1);
    const mix = s - idxA;

    for (let i = 0; i < NODE_COUNT; i++) {
      const [ax, ay, az] = getStageTargetPosition(i, idxA);
      const [bx, by, bz] = getStageTargetPosition(i, idxB);
      const vec = nodePositions.current[i]!;
      vec.set(
        THREE.MathUtils.lerp(ax, bx, mix),
        THREE.MathUtils.lerp(ay, by, mix),
        THREE.MathUtils.lerp(az, bz, mix),
      );
      const mesh = nodeRefs.current[i];
      if (mesh) mesh.position.copy(vec);
    }

    const attr = linesGeo.getAttribute('position') as THREE.BufferAttribute;
    const arr = attr.array as Float32Array;
    for (let p = 0; p < linePairs.length; p++) {
      const [iA, iB] = linePairs[p]!;
      const pA = nodePositions.current[iA]!;
      const pB = nodePositions.current[iB]!;
      const o = p * 6;
      arr[o] = pA.x;
      arr[o + 1] = pA.y;
      arr[o + 2] = pA.z;
      arr[o + 3] = pB.x;
      arr[o + 4] = pB.y;
      arr[o + 5] = pB.z;
    }
    attr.needsUpdate = true;

    // Dim connection lines smoothly during Problem scatter (Stage 1)
    linesMat.opacity = Math.max(0.08, 0.42 - bellWeight(s, 1, 0.9) * 0.32);

    // 1. Hero Funnel + Flowing Liquid Particles
    const funnelW = bellWeight(s, 0, 1.15);
    if (funnelGroupRef.current) {
      funnelGroupRef.current.visible = funnelW > 0.02;
      funnelGroupRef.current.scale.setScalar(0.38 + funnelW * 0.62);
      if (!reducedMotion) {
        funnelGroupRef.current.rotation.y += delta * 0.28;
        for (let k = 0; k < FUNNEL_PARTICLE_COUNT; k++) {
          const pm = funnelParticlesRef.current[k];
          if (!pm) continue;
          const phase = (state.clock.elapsedTime * 0.48 + k / FUNNEL_PARTICLE_COUNT) % 1;
          const y = 0.92 - phase * 1.85;
          const radial = Math.max(0.06, (1 - phase) * 0.42);
          const ang = k * 1.65 + state.clock.elapsedTime * 1.4;
          pm.position.set(Math.cos(ang) * radial, y, Math.sin(ang) * radial);
        }
      }
    }

    // 2. Problem Glass Sphere + Red Alert
    const problemW = bellWeight(s, 1, 1.1);
    if (problemGroupRef.current) {
      problemGroupRef.current.visible = problemW > 0.02;
      problemGroupRef.current.scale.setScalar(0.38 + problemW * 0.62);
      if (!reducedMotion) {
        problemGroupRef.current.rotation.y += delta * 0.25;
        if (problemBadgeRef.current) {
          const pulse = 1 + Math.sin(state.clock.elapsedTime * 3.4) * 0.12;
          problemBadgeRef.current.scale.setScalar(pulse);
        }
      }
    }

    // 3. What We Do: 2x2 Engine Glass Icons
    const engineW = bellWeight(s, 2, 1.1);
    if (engineGroupRef.current) {
      engineGroupRef.current.visible = engineW > 0.02;
      engineGroupRef.current.scale.setScalar(0.4 + engineW * 0.6);
      if (!reducedMotion) {
        engineGroupRef.current.rotation.y =
          Math.sin(state.clock.elapsedTime * 0.6) * 0.14;
      }
    }

    // 4. What You Get: Lead Profile Dashboard
    const profileW = bellWeight(s, 3, 1.1);
    if (profileGroupRef.current) {
      profileGroupRef.current.visible = profileW > 0.02;
      profileGroupRef.current.scale.setScalar(0.4 + profileW * 0.6);
      if (!reducedMotion) {
        profileGroupRef.current.rotation.y =
          -0.16 + Math.sin(state.clock.elapsedTime * 0.7) * 0.12;
      }
    }

    // 5. The Result: Ascending 3D Growth Chart + Arrow
    const growthW = bellWeight(s, 4, 1.1);
    if (growthGroupRef.current) {
      growthGroupRef.current.visible = growthW > 0.02;
      growthGroupRef.current.scale.set(1, Math.max(0.06, growthW), 1);
      if (!reducedMotion) {
        growthGroupRef.current.rotation.y =
          -0.22 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
      }
    }

    // 6. How We Measure: Transparent Analytics Screen
    const analyticsW = bellWeight(s, 5, 1.1);
    if (analyticsGroupRef.current) {
      analyticsGroupRef.current.visible = analyticsW > 0.02;
      analyticsGroupRef.current.scale.setScalar(0.4 + analyticsW * 0.6);
      if (!reducedMotion) {
        analyticsGroupRef.current.rotation.y =
          -0.15 + Math.cos(state.clock.elapsedTime * 0.6) * 0.1;
      }
    }

    // 7. Testimonial Glass Panel
    const testW = bellWeight(s, 6, 1.1);
    if (testimonialGroupRef.current) {
      testimonialGroupRef.current.visible = testW > 0.02;
      testimonialGroupRef.current.scale.setScalar(0.42 + testW * 0.58);
    }

    // 8. CTA Rocket Launching Through Soft Clouds
    const rocketW = bellWeight(s, 7, 1.1);
    if (rocketGroupRef.current) {
      rocketGroupRef.current.visible = rocketW > 0.02;
      rocketGroupRef.current.scale.setScalar(0.42 + rocketW * 0.58);
      if (!reducedMotion && rocketExhaustRef.current) {
        const flicker = 0.92 + Math.sin(state.clock.elapsedTime * 10) * 0.14;
        rocketExhaustRef.current.scale.set(1, flicker, 1);
      }
    }

    // 9. FAQ Giant Translucent Question Mark
    const faqW = bellWeight(s, 8, 1.15);
    if (faqGroupRef.current) {
      faqGroupRef.current.visible = faqW > 0.02;
      faqGroupRef.current.scale.setScalar(0.4 + faqW * 0.6);
      if (!reducedMotion) {
        faqGroupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.55) * 0.24;
      }
    }
  });

  return (
    <>
      <ambientLight intensity={0.96} />
      <hemisphereLight args={['#ffffff', '#dcebff', 0.92]} />
      <directionalLight position={[4, 5, 4]} intensity={1.45} color="#ffffff" />
      <directionalLight position={[-4, 2, -2]} intensity={0.7} color="#1d4ed8" />

      <group ref={rootGroupRef}>
        {/* Volumetric royal-blue ambient light ray */}
        <mesh position={[0, 0.25, -1.65]} rotation={[0, 0, -0.32]}>
          <coneGeometry args={[2.2, 4.8, 24, 1, true]} />
          <meshBasicMaterial
            color="#64b5f6"
            transparent
            opacity={0.075}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>

        {/* Continuous Orbital Glass Rings & Royal-Blue Metallic Rim */}
        <mesh ref={ring1Ref} rotation={[1.15, 0.25, 0]}>
          <torusGeometry args={[1.62, 0.018, 16, 72]} />
          <meshStandardMaterial
            color="#64b5f6"
            emissive="#0878e8"
            emissiveIntensity={0.62}
            metalness={0.55}
            roughness={0.22}
            transparent
            opacity={0.7}
          />
        </mesh>
        <mesh ref={ring2Ref} rotation={[-0.75, 0.62, 0.4]}>
          <torusGeometry args={[1.96, 0.014, 16, 72]} />
          <meshStandardMaterial
            color="#0b63ce"
            emissive="#0878e8"
            emissiveIntensity={0.45}
            metalness={0.65}
            roughness={0.2}
            transparent
            opacity={0.5}
          />
        </mesh>

        {/* 16 Persistent Glass Spheres + Interconnected Line Beams */}
        {Array.from({ length: NODE_COUNT }).map((_, i) => (
          <mesh
            key={i}
            ref={(el) => {
              nodeRefs.current[i] = el;
            }}
          >
            <sphereGeometry args={[i % 3 === 0 ? 0.13 : 0.09, 20, 20]} />
            <meshPhysicalMaterial
              color={i % 2 === 0 ? '#ffffff' : '#bae6fd'}
              transmission={0.78}
              transparent
              roughness={0.08}
              ior={1.46}
              thickness={0.35}
              clearcoat={1}
            />
          </mesh>
        ))}
        <lineSegments geometry={linesGeo} material={linesMat} />

        {!reducedMotion && (
          <Sparkles
            count={isMobile ? 28 : 64}
            scale={[3.8, 3.4, 2.4]}
            size={2.8}
            speed={0.35}
            color="#0878e8"
          />
        )}

        {/* STAGE 0 (Hero): Transparent 3D Qualification Funnel + Flowing Liquid Particles */}
        <group ref={funnelGroupRef} position={[0, 0.08, 0]}>
          <mesh geometry={funnelGlassGeo}>
            <meshPhysicalMaterial
              color="#edf5ff"
              transmission={0.86}
              transparent
              opacity={0.95}
              roughness={0.07}
              ior={1.5}
              thickness={0.6}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[0, 1.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.02, 0.032, 16, 64]} />
            <meshStandardMaterial
              color="#0878e8"
              metalness={0.7}
              roughness={0.18}
              emissive="#0878e8"
              emissiveIntensity={0.45}
            />
          </mesh>
          <mesh position={[0, -0.52, 0]}>
            <coneGeometry args={[0.38, 0.9, 32]} />
            <meshStandardMaterial
              color="#0878e8"
              emissive="#0878e8"
              emissiveIntensity={0.75}
              transparent
              opacity={0.78}
            />
          </mesh>
          {Array.from({ length: FUNNEL_PARTICLE_COUNT }).map((_, idx) => (
            <mesh
              key={idx}
              ref={(el) => {
                funnelParticlesRef.current[idx] = el;
              }}
              position={[0, 0.7 - (idx / FUNNEL_PARTICLE_COUNT) * 1.4, 0]}
            >
              <sphereGeometry args={[0.065, 14, 14]} />
              <meshStandardMaterial
                color="#38bdf8"
                emissive="#0878e8"
                emissiveIntensity={0.95}
              />
            </mesh>
          ))}
        </group>

        {/* STAGE 1 (The Problem): Transparent Glass Sphere with Scattered Unqualified Lead Crowd + Alert */}
        <group ref={problemGroupRef} visible={false} position={[0, 0.06, 0]}>
          <mesh>
            <sphereGeometry args={[1.04, 40, 40]} />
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
          {problemCrowd.map(([x, y, z], idx) => (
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
          <mesh ref={problemBadgeRef} position={[0.96, 0.8, 0.36]}>
            <sphereGeometry args={[0.2, 24, 24]} />
            <meshStandardMaterial
              color="#ef4444"
              emissive="#dc2626"
              emissiveIntensity={0.68}
            />
          </mesh>
        </group>

        {/* STAGE 2 (What We Do): 3D Qualification Engine (MQL/HQL/BANT/SQL) + Appointment Slab */}
        <group ref={engineGroupRef} visible={false} position={[0, 0.14, 0]}>
          {(
            [
              [-0.56, 0.52, '#0878e8'],
              [0.56, 0.52, '#64b5f6'],
              [-0.56, -0.22, '#092c70'],
              [0.56, -0.22, '#0878e8'],
            ] as const
          ).map(([tx, ty, color], idx) => (
            <Float key={idx} speed={1.6 + idx * 0.2} floatIntensity={0.2}>
              <group position={[tx, ty, 0]}>
                <mesh>
                  <boxGeometry args={[0.92, 0.6, 0.12]} />
                  <meshPhysicalMaterial
                    color="#ffffff"
                    transmission={0.76}
                    transparent
                    roughness={0.09}
                    clearcoat={1}
                  />
                </mesh>
                <mesh position={[0, 0, 0.09]}>
                  <octahedronGeometry args={[0.16, 0]} />
                  <meshStandardMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={0.45}
                    metalness={0.4}
                  />
                </mesh>
              </group>
            </Float>
          ))}
          <mesh position={[0, -0.84, 0.12]}>
            <boxGeometry args={[1.88, 0.34, 0.22]} />
            <meshStandardMaterial
              color="#0878e8"
              emissive="#0878e8"
              emissiveIntensity={0.65}
              metalness={0.35}
            />
          </mesh>
        </group>

        {/* STAGE 3 (What You Get): Floating 3D Lead Profile Dashboard */}
        <group ref={profileGroupRef} visible={false} position={[0, 0.08, 0]}>
          <Float speed={1.5} floatIntensity={0.2}>
            <mesh>
              <boxGeometry args={[2.1, 1.32, 0.1]} />
              <meshPhysicalMaterial
                color="#ffffff"
                transmission={0.78}
                transparent
                roughness={0.08}
                clearcoat={1}
              />
            </mesh>
            <mesh position={[-0.56, 0.08, 0.08]}>
              <boxGeometry args={[0.56, 0.68, 0.05]} />
              <meshStandardMaterial color="#dcebff" />
            </mesh>
            <mesh position={[0.34, 0.28, 0.08]}>
              <boxGeometry args={[0.9, 0.12, 0.04]} />
              <meshStandardMaterial color="#0878e8" />
            </mesh>
            <mesh position={[0.34, 0.02, 0.08]}>
              <boxGeometry args={[0.74, 0.1, 0.04]} />
              <meshStandardMaterial color="#64b5f6" />
            </mesh>
            <mesh position={[0.96, -0.44, 0.18]}>
              <sphereGeometry args={[0.2, 24, 24]} />
              <meshStandardMaterial
                color="#0878e8"
                emissive="#0878e8"
                emissiveIntensity={0.7}
              />
            </mesh>
          </Float>
        </group>

        {/* STAGE 4 (The Result): Ascending 3D Growth Bars + Curved Upward Arrow */}
        <group ref={growthGroupRef} visible={false} position={[0, -0.78, 0]}>
          {[0.46, 0.72, 1.0, 1.3, 1.62].map((h, idx) => (
            <mesh key={idx} position={[-0.92 + idx * 0.46, h / 2, 0]}>
              <boxGeometry args={[0.3, h, 0.3]} />
              <meshPhysicalMaterial
                color="#64b5f6"
                transmission={0.56}
                transparent
                opacity={0.94}
                roughness={0.12}
                clearcoat={1}
              />
            </mesh>
          ))}
          <mesh geometry={growthArrowGeo}>
            <meshStandardMaterial
              color="#0878e8"
              emissive="#0878e8"
              emissiveIntensity={0.6}
              metalness={0.45}
            />
          </mesh>
          <mesh position={[0.96, 1.72, 0.22]} rotation={[0, 0, -0.52]}>
            <coneGeometry args={[0.2, 0.44, 24]} />
            <meshStandardMaterial
              color="#0878e8"
              emissive="#0878e8"
              emissiveIntensity={0.68}
            />
          </mesh>
        </group>

        {/* STAGE 5 (How We Measure): Floating Transparent Analytics Screen */}
        <group ref={analyticsGroupRef} visible={false} position={[0, 0.08, 0]}>
          <mesh>
            <boxGeometry args={[2.22, 1.4, 0.1]} />
            <meshPhysicalMaterial
              color="#ffffff"
              transmission={0.8}
              transparent
              roughness={0.08}
              clearcoat={1}
            />
          </mesh>
          {[0.34, 0.54, 0.76, 0.98].map((h, i) => (
            <mesh key={i} position={[-0.78 + i * 0.28, -0.46 + h / 2, 0.08]}>
              <boxGeometry args={[0.16, h, 0.06]} />
              <meshStandardMaterial color={i > 1 ? '#0878e8' : '#64b5f6'} />
            </mesh>
          ))}
          <mesh geometry={analyticsLineGeo}>
            <meshStandardMaterial
              color="#092c70"
              emissive="#0878e8"
              emissiveIntensity={0.35}
            />
          </mesh>
          <mesh position={[0.56, -0.06, 0.1]}>
            <torusGeometry args={[0.34, 0.07, 16, 48, Math.PI * 1.84]} />
            <meshStandardMaterial
              color="#0878e8"
              emissive="#0878e8"
              emissiveIntensity={0.6}
            />
          </mesh>
        </group>

        {/* STAGE 6 (Testimonial): Floating Glass Panel */}
        <group ref={testimonialGroupRef} visible={false} position={[0, 0.06, 0]}>
          <Float speed={1.4} floatIntensity={0.2}>
            <mesh rotation={[0.05, -0.18, 0]}>
              <boxGeometry args={[1.95, 1.18, 0.1]} />
              <meshPhysicalMaterial
                color="#edf5ff"
                transmission={0.84}
                transparent
                roughness={0.07}
                clearcoat={1}
              />
            </mesh>
            <mesh position={[0.72, 0.42, 0.22]}>
              <sphereGeometry args={[0.24, 24, 24]} />
              <meshPhysicalMaterial
                color="#64b5f6"
                transmission={0.75}
                roughness={0.1}
                clearcoat={1}
              />
            </mesh>
          </Float>
        </group>

        {/* STAGE 7 (CTA): 3D Rocket Launching Through Soft Clouds */}
        <group ref={rocketGroupRef} visible={false} position={[0, 0.18, 0]}>
          <Float speed={2.1} floatIntensity={0.28}>
            <group rotation={[0, 0, -0.18]}>
              <mesh position={[0, 0.58, 0]}>
                <coneGeometry args={[0.36, 0.64, 32]} />
                <meshStandardMaterial color="#0878e8" roughness={0.18} metalness={0.4} />
              </mesh>
              <mesh position={[0, -0.05, 0]}>
                <cylinderGeometry args={[0.36, 0.32, 0.72, 32]} />
                <meshPhysicalMaterial
                  color="#ffffff"
                  roughness={0.14}
                  clearcoat={1}
                  metalness={0.15}
                />
              </mesh>
              <mesh position={[-0.36, -0.28, 0]} rotation={[0, 0, 0.45]}>
                <boxGeometry args={[0.24, 0.36, 0.06]} />
                <meshStandardMaterial color="#0878e8" metalness={0.35} />
              </mesh>
              <mesh position={[0.36, -0.28, 0]} rotation={[0, 0, -0.45]}>
                <boxGeometry args={[0.24, 0.36, 0.06]} />
                <meshStandardMaterial color="#0878e8" metalness={0.35} />
              </mesh>
              <mesh position={[0, 0.06, 0.32]}>
                <sphereGeometry args={[0.14, 24, 24]} />
                <meshStandardMaterial
                  color="#64b5f6"
                  emissive="#0878e8"
                  emissiveIntensity={0.7}
                />
              </mesh>
              <mesh
                ref={rocketExhaustRef}
                position={[0, -0.58, 0]}
                rotation={[Math.PI, 0, 0]}
              >
                <coneGeometry args={[0.2, 0.46, 24]} />
                <meshStandardMaterial
                  color="#fb923c"
                  emissive="#f97316"
                  emissiveIntensity={1.15}
                />
              </mesh>
            </group>
          </Float>
          {rocketClouds.map(([cx, cy, cz, cr], idx) => (
            <mesh key={idx} position={[cx, cy, cz]}>
              <sphereGeometry args={[cr, 20, 20]} />
              <meshStandardMaterial color="#ffffff" roughness={0.62} />
            </mesh>
          ))}
        </group>

        {/* STAGE 8 (FAQ): Giant Translucent 3D Question Mark */}
        <group ref={faqGroupRef} visible={false} position={[0, 0.08, 0]}>
          <mesh geometry={faqQuestionGeo}>
            <meshPhysicalMaterial
              color="#64b5f6"
              transmission={0.78}
              transparent
              roughness={0.08}
              ior={1.48}
              thickness={0.5}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[0, -0.58, 0]}>
            <sphereGeometry args={[0.15, 24, 24]} />
            <meshStandardMaterial
              color="#0878e8"
              emissive="#0878e8"
              emissiveIntensity={0.58}
            />
          </mesh>
        </group>

        {/* Shared Glass Pedestal + Soft Ground Contact Shadow */}
        <mesh position={[0, -1.26, 0]} receiveShadow>
          <cylinderGeometry args={[1.45, 1.56, 0.12, 48]} />
          <meshPhysicalMaterial
            color="#dcebff"
            transmission={0.74}
            transparent
            roughness={0.14}
            clearcoat={1}
          />
        </mesh>
      </group>

      {!isMobile && (
        <ContactShadows
          position={[baseOffsetXForShadow(size.width), -1.33, 0]}
          opacity={0.28}
          scale={5.2}
          blur={2.4}
          far={2.6}
        />
      )}
    </>
  );
}

function baseOffsetXForShadow(viewportWidth: number): number {
  return viewportWidth >= 900 ? 1.46 : 0;
}

export function OrbitalNetworkCanvas({
  targetStage,
  reducedMotion,
  isMobile,
  onContextLost,
}: OrbitalNetworkCanvasProps) {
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
      camera={{ position: [0, 0.16, 4.65], fov: 40, near: 0.1, far: 30 }}
      gl={{
        antialias: !isMobile,
        alpha: true,
        powerPreference: isMobile ? 'low-power' : 'default',
      }}
      onCreated={handleCreated}
    >
      <Suspense fallback={null}>
        <Continuous3DWorld
          targetStage={targetStage}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />
      </Suspense>
    </Canvas>
  );
}
