import { Component, Suspense, useEffect, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import * as THREE from 'three';
import { Canvas } from '@react-three/fiber';
import type { ThemeMode } from '../../data/portfolioData';
import { GlassRings } from './GlassRings';

interface GlassSceneProps {
  theme: ThemeMode;
  reducedMotion: boolean;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: ReactNode; fallback: ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function detectSoftwareGl(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const probeCanvas = document.createElement('canvas');
    const gl =
      probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
    if (!gl) return true;
    const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
    const rendererParam = debugExt
      ? debugExt.UNMASKED_RENDERER_WEBGL
      : gl.RENDERER;
    const gpuName = String(gl.getParameter(rendererParam) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpuName);
  } catch {
    return true;
  }
}

function FallbackGlassBackdrop({ theme }: { theme: ThemeMode }) {
  const isDark = theme === 'dark';
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 flex items-center justify-end pr-8 lg:pr-24 opacity-80"
    >
      <div
        className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-2xl"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 30% 30%, rgba(56,189,248,0.34), rgba(37,99,235,0.22) 45%, rgba(251,146,60,0.24) 78%, transparent)'
            : 'radial-gradient(circle at 30% 30%, rgba(2,132,199,0.22), rgba(37,99,235,0.16) 45%, rgba(234,88,12,0.18) 78%, transparent)',
        }}
      />
    </div>
  );
}

export function GlassScene({ theme, reducedMotion }: GlassSceneProps) {
  const [isMobile, setIsMobile] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );
  const [contextLost, setContextLost] = useState(false);

  const isSoftwareGl = useMemo(() => detectSoftwareGl(), []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isDark = theme === 'dark';

  return (
    <div
      data-testid="glass-canvas-wrapper"
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none overflow-hidden"
    >
      {/* Subtle atmospheric depth glow behind 3D glass rings */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 72% 38%, rgba(37, 99, 235, 0.18) 0%, rgba(56, 189, 248, 0.08) 26%, transparent 56%), radial-gradient(circle at 58% 66%, rgba(251, 146, 60, 0.11) 0%, transparent 44%)'
            : 'radial-gradient(circle at 72% 38%, rgba(37, 99, 235, 0.13) 0%, rgba(2, 132, 199, 0.08) 28%, transparent 58%), radial-gradient(circle at 58% 66%, rgba(234, 88, 12, 0.08) 0%, transparent 45%)',
        }}
      />

      {contextLost ? (
        <FallbackGlassBackdrop theme={theme} />
      ) : (
        <CanvasErrorBoundary fallback={<FallbackGlassBackdrop theme={theme} />}>
          <Canvas
            dpr={isSoftwareGl ? 1 : [1, 2]}
            frameloop={isSoftwareGl || reducedMotion ? 'demand' : 'always'}
            camera={{ position: [0, 0, 7.2], fov: 40, near: 0.1, far: 40 }}
            gl={{
              antialias: !isSoftwareGl,
              alpha: true,
              powerPreference: 'high-performance',
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: isDark ? 1.15 : 1.05,
            }}
            onCreated={({ gl }) => {
              const dom = gl.domElement;
              const onLost = (e: Event) => {
                e.preventDefault();
                setContextLost(true);
              };
              const onRestored = () => {
                setContextLost(false);
              };
              dom.addEventListener('webglcontextlost', onLost, false);
              dom.addEventListener('webglcontextrestored', onRestored, false);
            }}
          >
            <Suspense fallback={null}>
              <GlassRings
                theme={theme}
                reducedMotion={reducedMotion}
                isMobile={isMobile}
                isSoftwareGl={isSoftwareGl}
              />
            </Suspense>
          </Canvas>
        </CanvasErrorBoundary>
      )}
    </div>
  );
}
