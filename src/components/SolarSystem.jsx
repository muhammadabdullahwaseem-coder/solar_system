import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Html, Environment, useTexture } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette } from '@react-three/postprocessing';
import * as THREE from 'three';
import Planet from './Planet';
import { solarSystemData } from '../solarSystemData';

function CanvasLoader() {
  // Fallback UI while heavy textures load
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

function MilkyWaySkybox() {
  const texture = useTexture('/textures/2k_stars_milky_way.jpg');
  texture.colorSpace = THREE.SRGBColorSpace;
  const skyboxRef = useRef();

  useFrame((state, delta) => {
    if (skyboxRef.current) {
      skyboxRef.current.rotation.y += 0.02 * delta;
    }
  });

  return (
    <mesh ref={skyboxRef}>
      <sphereGeometry args={[500, 64, 64]} />
      <meshBasicMaterial map={texture} side={THREE.BackSide} />
    </mesh>
  );
}

function CameraController({ targetMesh }) {
  const controlsRef = useRef();

  useFrame((state) => {
    if (controlsRef.current && targetMesh) {
      // Track the selected celestial body
      const vec = new THREE.Vector3();
      targetMesh.getWorldPosition(vec);

      // Align the target slightly right of the screen center
      const right = new THREE.Vector3(1, 0, 0).applyQuaternion(state.camera.quaternion);
      const radius = targetMesh.geometry.parameters.radius || 2;
      const offsetDistance = radius * 3.5; 
      
      const targetPos = vec.clone().add(right.multiplyScalar(offsetDistance));
      controlsRef.current.target.lerp(targetPos, 0.05);

      // Calculate zoom distance dynamically based on object radius
      const dir = state.camera.position.clone().sub(vec).normalize();
      const zoomDistance = radius * 6 + 10;
      const idealCameraPos = vec.clone().add(dir.multiplyScalar(zoomDistance));
      
      state.camera.position.lerp(idealCameraPos, 0.05);
      state.camera.lookAt(targetPos);
      
      controlsRef.current.update();
    } else if (controlsRef.current && !targetMesh) {
      // Return to system center if nothing is selected
      controlsRef.current.target.lerp(new THREE.Vector3(0,0,0), 0.05);
      controlsRef.current.update();
    }
  });

  return (
    <OrbitControls 
      ref={controlsRef} 
      enabled={!targetMesh}
      enablePan={true} 
      enableZoom={true} 
      enableRotate={true} 
      makeDefault 
      minDistance={2}
      maxDistance={800}
    />
  );
}

export default function SolarSystem({ onBodySelect, targetMesh }) {
  const handleBodyClick = (bodyData, mesh) => {
    onBodySelect(bodyData, mesh);
  };

  const handlePointerMissed = () => {
    onBodySelect(null, null);
  };

  return (
    <div className="w-full h-full absolute inset-0 bg-black cursor-crosshair">
      <Canvas camera={{ position: [0, 80, 160], fov: 45 }} onPointerMissed={handlePointerMissed}>
        <Suspense fallback={<CanvasLoader />}>
          <MilkyWaySkybox />
          
          {/* Global lighting */}
          <ambientLight intensity={0.15} />
          <pointLight position={[0, 0, 0]} intensity={2500} decay={2} distance={800} color="#fffcf5" />

          <CameraController targetMesh={targetMesh} />

          {/* Render system bodies */}
          {solarSystemData.map(body => (
            <Planet 
              key={body.id} 
              data={body} 
              onBodyClick={handleBodyClick} 
            />
          ))}

          {/* Cinematic post-processing */}
          <EffectComposer disableNormalPass>
            <Bloom 
              luminanceThreshold={1.2} 
              mipmapBlur={true} 
              intensity={1.5} 
              levels={8}
            />
            <Vignette eskil={false} offset={0.1} darkness={1.1} />
          </EffectComposer>

        </Suspense>
      </Canvas>
    </div>
  );
}
