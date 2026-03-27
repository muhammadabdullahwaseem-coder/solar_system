import React, { useRef, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { useTexture, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Scale factor to normalize all bodies to fit the viewer
function getDisplayScale(data) {
  return data.hasRings ? 1.8 / data.radius : 2.5 / data.radius;
}

function ViewerPlanet({ data }) {
  const { radius, textureUrl, color, type, hasRings, ringTextureUrl } = data;
  const displayScale = getDisplayScale(data);

  return (
    <group scale={[displayScale, displayScale, displayScale]}>
      <mesh>
        <sphereGeometry args={[radius, 64, 64]} />
        {textureUrl ? (
          <ViewerTexture type={type} textureUrl={textureUrl} color={color} />
        ) : (
          type === 'Star' ? (
            <meshBasicMaterial color={[2, 1.5, 0.5]} toneMapped={false} />
          ) : (
            <meshStandardMaterial color={color} roughness={0.7} metalness={0.2} />
          )
        )}
      </mesh>
      {hasRings && ringTextureUrl && (
        <ViewerRing data={data} />
      )}
    </group>
  );
}

function ViewerTexture({ type, textureUrl, color }) {
  const texture = useTexture(textureUrl);
  texture.colorSpace = THREE.SRGBColorSpace;

  return type === 'Star' ? (
    <meshBasicMaterial map={texture} color={[2, 1.5, 0.5]} toneMapped={false} />
  ) : (
    <meshStandardMaterial map={texture} roughness={0.7} metalness={0.1} />
  );
}

// Saturn ring with proper Polar UV remapping
function ViewerRing({ data }) {
  const ringGeoRef = useRef();
  const texture = useTexture(data.ringTextureUrl);
  texture.colorSpace = THREE.SRGBColorSpace;

  const innerRadius = data.radius * 1.2;
  const outerRadius = data.radius * 2.5;

  useEffect(() => {
    if (!ringGeoRef.current) return;
    const pos = ringGeoRef.current.attributes.position;
    const uv = ringGeoRef.current.attributes.uv;

    // Remap Cartesian to Polar UVs
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const r = Math.sqrt(x * x + y * y);
      const u = (r - innerRadius) / (outerRadius - innerRadius);
      uv.setXY(i, u, 0);
    }
    uv.needsUpdate = true;
  }, [data.radius, innerRadius, outerRadius]);

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry ref={ringGeoRef} args={[innerRadius, outerRadius, 128]} />
      <meshBasicMaterial
        map={texture}
        transparent={true}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}

export default function PlanetViewer({ data }) {
  if (!data) return null;

  return (
    <div className="w-full h-full">
      <Canvas
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 2, 8], fov: 45 }}
        
      >
        <Suspense fallback={null}>
          {/* High ambient light to reveal the dark side */}
          <ambientLight intensity={1.5} />

          {/* Main Key Light (Front Right) */}
          <directionalLight position={[5, 3, 5]} intensity={2} color="#ffffff" />

          {/* Fill Light (Front Left) to soften shadows */}
          <directionalLight position={[-5, 3, 5]} intensity={1.5} color="#e0f2fe" />

          {/* Back Rim Light to give the sphere a 3D pop off the background */}
          <directionalLight position={[0, -5, -5]} intensity={1.5} color="#ffffff" />

          <OrbitControls enableZoom={true} enablePan={false} autoRotate={true} autoRotateSpeed={0.5} makeDefault />

          <ViewerPlanet data={data} />
        </Suspense>
      </Canvas>
    </div>
  );
}
