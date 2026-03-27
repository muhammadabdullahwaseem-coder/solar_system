import { useGLTF } from '@react-three/drei';
import { useEffect } from 'react';
import * as THREE from 'three';

// Pre-load the asset for optimization
useGLTF.preload('/textures/cinematic_nebula_dome.glb');

export default function Skybox() {
  // Load the new cinematic model
  const { scene } = useGLTF('/textures/cinematic_nebula_dome.glb');

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        // Enforce back-side rendering so we see the inside of the skybox dome
        child.material.side = THREE.BackSide;
        // Prevent depth-writing to ensure planets always render in front
        child.material.depthWrite = false;
        // Tone-mapping true allows Bloom/post-processing to calculate proper glow
        child.material.toneMapped = true;
        // Set a balanced emissive intensity so it glows but isn't blinding
        if (child.material.emissiveIntensity !== undefined) {
          child.material.emissiveIntensity = 1.35;
        }
        // Push the entire object to the absolute background render order
        child.renderOrder = -1;
      }
    });
  }, [scene]);

  // Scale it massively to provide an immersive 3D background void
  return <primitive object={scene} scale={[1200, 1200, 1200]} />;
}
