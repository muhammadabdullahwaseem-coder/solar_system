import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Html, Stars, Sparkles } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import Planet from './Planet';
import OrbitPath from './OrbitPath';
import { solarSystemData } from '../solarSystemData';
function CanvasLoader() {
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center p-8 rounded-2xl bg-[#000a1f]/80 backdrop-blur-md border border-cyan-500/50 shadow-[0_0_20px_rgba(0,255,255,0.4)]">
        <div className="w-16 h-16 border-4 border-cyan-900 border-t-cyan-400 rounded-full animate-spin mb-4"></div>
        <h2 className="text-cyan-400 font-bold tracking-widest uppercase whitespace-nowrap drop-shadow-[0_0_8px_rgba(0,255,255,0.8)]">Loading Universe...</h2>
        <p className="text-cyan-200/50 text-xs mt-2 tracking-widest">Acquiring 2K Textures</p>
      </div>
    </Html>
  );
}

export default function SolarSystem({ onBodySelect }) {
  const handleBodyClick = (bodyData, mesh) => {
    onBodySelect(bodyData, mesh);
  };

  const handlePointerMissed = () => {
    onBodySelect(null, null);
  };

  return (
    <div className="w-full h-full absolute inset-0 bg-black cursor-crosshair">
      <Canvas
        gl={{ antialias: true, toneMapping: THREE.ACESFilmicToneMapping, outputColorSpace: THREE.SRGBColorSpace }}
        camera={{ position: [0, 80, 160], fov: 45, near: 1, far: 2000 }}
        onPointerMissed={handlePointerMissed}
      >
        <Suspense fallback={<CanvasLoader />}>
          {/* Pure procedural void */}
          <color attach="background" args={['#010308']} />

          {/* Procedural starfield */}
          <Stars radius={300} depth={60} count={10000} factor={7} saturation={0} fade={true} speed={0} />

          {/* Parallax cosmic dust */}
          <Sparkles count={4000} scale={600} size={1.5} speed={0} opacity={0.15} color="#88badd" />

          {/* Procedural Deep Space Dust Lanes (True 3D, No Billboarding) */}
          {/* Massive deep-purple background mist */}
          <Sparkles count={400} scale={1200} size={200} speed={0} opacity={0.03} color="#4a148c" noise={10} />
          {/* Expansive deep-blue mid-ground gas */}
          <Sparkles count={400} scale={1000} size={150} speed={0} opacity={0.04} color="#0288d1" noise={10} />
          {/* Vibrant violet/pink accent dust */}
          <Sparkles count={200} scale={800} size={100} speed={0.1} opacity={0.06} color="#6a1b9a" />

          {/* Global lighting */}
          <ambientLight intensity={0.15} />
          <pointLight position={[0, 0, 0]} intensity={2500} decay={2} distance={800} color="#fffcf5" />

          {/* Standard orbit controls — no camera chase */}
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            makeDefault
            minDistance={2}
            maxDistance={800}
          />

          {/* Render system bodies */}
          {solarSystemData.map(body => (
            <React.Fragment key={body.id}>
              {body.distanceFromSun > 0 && (
                <OrbitPath radius={body.distanceFromSun} />
              )}
              <Planet
                data={body}
                onBodyClick={handleBodyClick}
              />
            </React.Fragment>
          ))}

          {/* Cinematic post-processing */}
          <EffectComposer disableNormalPass>
            <Bloom
              luminanceThreshold={0.2}
              luminanceSmoothing={0.9}
              mipmapBlur
              intensity={1.5}
            />
            <Vignette eskil={false} offset={0.1} darkness={0.9} />
          </EffectComposer>

        </Suspense>
      </Canvas>
    </div>
  );
}
