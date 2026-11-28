import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import {
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
} from '@react-three/drei';
import type { ThemeMode } from '../../data/portfolioData';
import { computeScrollProgress } from '../../utils/portfolioLogic';

interface GlassRingsProps {
  theme: ThemeMode;
  reducedMotion: boolean;
  isMobile: boolean;
  isSoftwareGl: boolean;
}

interface RingSpec {
  id: string;
  radius: number;
  tube: number;
  position: [number, number, number];
  rotation: [number, number, number];
  colorDark: string;
  colorLight: string;
}

const RING_SPECS: RingSpec[] = [
  {
    id: 'primary-ring',
    radius: 1.62,
    tube: 0.34,
    position: [0, 0, 0],
    rotation: [0.4, 0.2, 0],
    colorDark: '#dbeafe',
    colorLight: '#e0f2fe',
  },
  {
    id: 'secondary-ring',
    radius: 1.42,
    tube: 0.29,
    position: [0.64, -0.14, 0.18],
    rotation: [-0.5, 0.8, 0.3],
    colorDark: '#e0f2fe',
    colorLight: '#dbeafe',
  },
  {
    id: 'accent-ring',
    radius: 1.24,
    tube: 0.25,
    position: [-0.56, 0.22, -0.16],
    rotation: [0.2, -0.6, 0.7],
    colorDark: '#ffedd5',
    colorLight: '#fef3c7',
  },
];

export function GlassRings({
  theme,
  reducedMotion,
  isMobile,
  isSoftwareGl,
}: GlassRingsProps) {
  const clusterRef = useRef<THREE.Group>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const scrollRef = useRef(0);

  const { gl, invalidate } = useThree();

  const radialSegments = isMobile ? 32 : 64;
  const tubularSegments = isMobile ? 96 : 180;

  useEffect(() => {
    const handlePointerMove = (event: MouseEvent) => {
      if (reducedMotion) return;
      const nx = (event.clientX / Math.max(window.innerWidth, 1)) * 2 - 1;
      const ny = (event.clientY / Math.max(window.innerHeight, 1)) * 2 - 1;
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };

    const handleScroll = () => {
      scrollRef.current = computeScrollProgress(
        window.scrollY,
        window.innerHeight,
      );
      if (isSoftwareGl || reducedMotion) {
        invalidate();
      }
    };

    handleScroll();
    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [reducedMotion, isSoftwareGl, invalidate]);

  // Software WebGL paced invalidation using gl.fenceSync afterDraw so CPU never starves
  useEffect(() => {
    if (!isSoftwareGl || reducedMotion) return;

    let disposed = false;
    let timerId = 0;

    const context = gl.getContext() as WebGL2RenderingContext;

    const scheduleNext = () => {
      if (disposed) return;
      if (typeof context.fenceSync === 'function') {
        const sync = context.fenceSync(context.SYNC_GPU_COMMANDS_COMPLETE, 0);
        context.flush();
        const poll = () => {
          if (disposed) {
            if (sync) context.deleteSync(sync);
            return;
          }
          const state = sync
            ? context.getSyncParameter(sync, context.SYNC_STATUS)
            : context.SIGNALED;
          if (state === context.UNSIGNALED) {
            timerId = window.setTimeout(poll, 8);
          } else {
            if (sync) context.deleteSync(sync);
            timerId = window.setTimeout(() => {
              if (!disposed) {
                invalidate();
                scheduleNext();
              }
            }, 90);
          }
        };
        timerId = window.setTimeout(poll, 8);
      } else {
        timerId = window.setTimeout(() => {
          if (!disposed) {
            invalidate();
            scheduleNext();
          }
        }, 100);
      }
    };

    invalidate();
    scheduleNext();

    return () => {
      disposed = true;
      window.clearTimeout(timerId);
    };
  }, [gl, invalidate, isSoftwareGl, reducedMotion]);

  useFrame((state, delta) => {
    const cluster = clusterRef.current;
    const rings = ringsRef.current;
    if (!cluster || !rings) return;

    const clampedDelta = Math.min(delta, 0.05);
    const scrollProgress = scrollRef.current;

    const baseX = isMobile ? 0.25 : 1.48;
    const baseY = isMobile ? 1.35 : 0.06;
    const baseScale = isMobile ? 0.56 : 0.96;

    const targetPosX = baseX + scrollProgress * (isMobile ? 0.15 : 0.95);
    const targetPosY = baseY + scrollProgress * 0.45;
    const targetPosZ = -scrollProgress * 1.4;
    const targetScale = baseScale * (1 - scrollProgress * 0.22);

    if (reducedMotion) {
      cluster.position.set(targetPosX, targetPosY, targetPosZ);
      cluster.scale.setScalar(targetScale);
      rings.rotation.set(0, 0, 0);
      return;
    }

    const dampFactor = 4.2;
    cluster.position.x = THREE.MathUtils.damp(
      cluster.position.x,
      targetPosX,
      dampFactor,
      clampedDelta,
    );
    cluster.position.y = THREE.MathUtils.damp(
      cluster.position.y,
      targetPosY,
      dampFactor,
      clampedDelta,
    );
    cluster.position.z = THREE.MathUtils.damp(
      cluster.position.z,
      targetPosZ,
      dampFactor,
      clampedDelta,
    );

    const nextScale = THREE.MathUtils.damp(
      cluster.scale.x,
      targetScale,
      dampFactor,
      clampedDelta,
    );
    cluster.scale.setScalar(nextScale);

    const elapsed = state.clock.getElapsedTime();
    const targetRotX =
      pointerRef.current.y * 0.22 +
      Math.sin(elapsed * 0.35) * 0.08 +
      scrollProgress * 0.35;
    const targetRotY =
      pointerRef.current.x * 0.3 +
      elapsed * 0.14 +
      scrollProgress * 0.45;

    rings.rotation.x = THREE.MathUtils.damp(
      rings.rotation.x,
      targetRotX,
      3.5,
      clampedDelta,
    );
    rings.rotation.y = THREE.MathUtils.damp(
      rings.rotation.y,
      targetRotY,
      3.5,
      clampedDelta,
    );
  });

  const isDark = theme === 'dark';

  const envIntensity = isDark ? 1.45 : 1.15;

  const fallbackGlassMaterialProps = useMemo(
    () => ({
      roughness: 0.02,
      metalness: isDark ? 0.1 : 0.06,
      ior: 1.52,
      reflectivity: 1,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
      iridescence: 1,
      iridescenceIOR: 1.38,
      iridescenceThicknessMinimum: 140,
      iridescenceThicknessMaximum: 680,
      transparent: true,
      depthWrite: false,
      opacity: isDark ? 0.36 : 0.44,
      envMapIntensity: isDark ? 3.2 : 2.1,
      attenuationDistance: 2.0,
      attenuationColor: new THREE.Color(isDark ? '#2563eb' : '#60a5fa'),
    }),
    [isDark],
  );

  const ringsMarkup = (
    <group ref={ringsRef}>
      {RING_SPECS.map((ring) => (
        <mesh
          key={ring.id}
          position={ring.position}
          rotation={ring.rotation}
          castShadow={false}
          receiveShadow={false}
        >
          <torusGeometry
            args={[ring.radius, ring.tube, radialSegments, tubularSegments]}
          />
          {isSoftwareGl ? (
            <meshPhysicalMaterial
              color={isDark ? '#172554' : ring.colorLight}
              {...fallbackGlassMaterialProps}
            />
          ) : (
            <MeshTransmissionMaterial
              transmission={1}
              thickness={1.4}
              roughness={0.04}
              ior={1.5}
              chromaticAberration={0.18}
              anisotropicBlur={0.15}
              backside={true}
              resolution={isMobile ? 256 : 512}
              samples={isMobile ? 3 : 6}
              color={isDark ? ring.colorDark : ring.colorLight}
              attenuationDistance={2.8}
              attenuationColor={isDark ? '#38bdf8' : '#93c5fd'}
            />
          )}
        </mesh>
      ))}
    </group>
  );

  return (
    <>
      <Environment resolution={256} environmentIntensity={envIntensity}>
        {/* Overhead crisp specular strip */}
        <Lightformer
          form="rect"
          intensity={isDark ? 4.2 : 3.2}
          color="#ffffff"
          position={[0, 5.5, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[10, 2.2, 1]}
        />
        {/* Cool Cobalt / Cyan strip top-left */}
        <Lightformer
          form="rect"
          intensity={isDark ? 6.4 : 4.2}
          color="#2563eb"
          position={[-5, 3, 2]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[6, 8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={isDark ? 5.4 : 3.4}
          color="#38bdf8"
          position={[4.5, 2.5, -4]}
          rotation={[0, -Math.PI / 2.6, 0]}
          scale={[7, 4, 1]}
        />
        {/* Warm Amber / Coral dispersion rim bottom-left & right */}
        <Lightformer
          form="rect"
          intensity={isDark ? 5.8 : 3.8}
          color="#fb923c"
          position={[-4.5, -3.5, 1.5]}
          rotation={[0, Math.PI / 2.5, 0]}
          scale={[6, 3.5, 1]}
        />
        <Lightformer
          form="ring"
          intensity={isDark ? 3.8 : 2.6}
          color="#fb923c"
          position={[3.5, -2.8, 3]}
          rotation={[0, -Math.PI / 4, 0]}
          scale={3.5}
        />
      </Environment>

      <hemisphereLight
        args={[
          isDark ? '#38bdf8' : '#e0f2fe',
          isDark ? '#0f172a' : '#cbd5e1',
          isDark ? 0.5 : 0.8,
        ]}
      />
      <directionalLight
        position={[4, 6, 5]}
        intensity={isDark ? 1.5 : 1.2}
        color="#f8fafc"
      />
      <pointLight
        position={[-4, 2.5, 3.5]}
        intensity={isDark ? 24 : 12}
        distance={14}
        color="#2563eb"
      />
      <pointLight
        position={[3.5, -2.5, 3]}
        intensity={isDark ? 22 : 11}
        distance={14}
        color="#fb923c"
      />

      <group
        ref={clusterRef}
        position={[isMobile ? 0.25 : 1.48, isMobile ? 1.35 : 0.06, 0]}
        scale={isMobile ? 0.56 : 0.96}
      >
        {reducedMotion ? (
          ringsMarkup
        ) : (
          <Float
            speed={1.3}
            rotationIntensity={0.28}
            floatIntensity={0.42}
            floatingRange={[-0.14, 0.14]}
          >
            {ringsMarkup}
          </Float>
        )}
      </group>
    </>
  );
}
