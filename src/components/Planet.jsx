import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import OrbitPath from './OrbitPath';

function TexturedMaterial({ type, textureUrl, color }) {
  const texture = useTexture(textureUrl);
  // Enforce correct color space for textures
  texture.colorSpace = THREE.SRGBColorSpace;
  
  return type === "Star" ? (
    <meshBasicMaterial 
      map={texture} 
      color={[2, 1.5, 0.5]} 
      toneMapped={false} 
    />
  ) : (
    <meshStandardMaterial map={texture} roughness={0.7} metalness={0.1} />
  );
}

function BasicMaterial({ type, color }) {
  return type === "Star" ? (
    <meshBasicMaterial color={[2, 1.5, 0.5]} toneMapped={false} />
  ) : (
    <meshStandardMaterial color={color} roughness={0.7} metalness={0.2} />
  );
}

// Atmospheric rim-light glow configuration per planet
const ATMOSPHERE_CONFIG = {
  earth: { color: '#5599ff', opacity: 0.12 },
  venus: { color: '#ffcc77', opacity: 0.10 },
  mars:  { color: '#ff7744', opacity: 0.08 },
};

function AtmosphericGlow({ planetId, radius }) {
  const config = ATMOSPHERE_CONFIG[planetId];
  if (!config) return null;

  return (
    <mesh scale={[1.05, 1.05, 1.05]}>
      <sphereGeometry args={[radius, 64, 64]} />
      <meshBasicMaterial 
        color={config.color} 
        transparent={true} 
        opacity={config.opacity} 
        blending={THREE.AdditiveBlending} 
        side={THREE.BackSide} 
        depthWrite={false} 
      />
    </mesh>
  );
}

function SaturnRings({ radius, ringTextureUrl }) {
  const ringTexture = useTexture(ringTextureUrl);
  ringTexture.colorSpace = THREE.SRGBColorSpace;
  const ringGeoRef = useRef();

  useEffect(() => {
    if (ringGeoRef.current) {
      const pos = ringGeoRef.current.attributes.position;
      const uv = ringGeoRef.current.attributes.uv;
      const innerRadius = radius * 1.4;
      const outerRadius = radius * 2.2;

      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const r = Math.sqrt(x * x + y * y);
        
        // Remap cartesian coordinates to polar UVs
        const u = (r - innerRadius) / (outerRadius - innerRadius);
        uv.setXY(i, u, 0); 
      }
      uv.needsUpdate = true;
    }
  }, [radius]);
  
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry ref={ringGeoRef} args={[radius * 1.4, radius * 2.2, 128]} />
      <meshBasicMaterial 
        map={ringTexture} 
        transparent={true} 
        side={THREE.DoubleSide} 
        depthWrite={false} 
        opacity={0.9} 
      />
    </mesh>
  );
}

const Planet = React.memo(({ data, onBodyClick, isMoon = false }) => {
  const planetRef = useRef();
  const orbitGroupRef = useRef();
  
  const { 
    name, type, radius, distanceFromSun, orbitalSpeed, rotationSpeed, color, moons, hasRings, textureUrl, ringTextureUrl 
  } = data;

  const distance = isMoon ? data.distanceFromPlanet : distanceFromSun;

  useFrame((state) => {
    // Speed multiplier for animations
    const TIME_SCALE = 60;
    const time = state.clock.elapsedTime * TIME_SCALE;

    // Update local rotation and orbital position
    if (planetRef.current) {
      planetRef.current.rotation.y = rotationSpeed * time;
    }
    if (orbitGroupRef.current) {
      orbitGroupRef.current.rotation.y = orbitalSpeed * time;
    }
  });

  const handlePointerOver = (e) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
  };

  const handlePointerOut = (e) => {
    e.stopPropagation();
    document.body.style.cursor = 'default';
  };

  const handleClick = (e) => {
    e.stopPropagation();
    onBodyClick(data, planetRef.current);
  };

  return (
    <group ref={orbitGroupRef}>
      <mesh 
        ref={planetRef} 
        position={[distance, 0, 0]}
        onClick={handleClick}
        onPointerOver={handlePointerOver}
        onPointerOut={handlePointerOut}
      >
        <sphereGeometry args={[radius, 64, 64]} />
        
        {textureUrl ? (
          <TexturedMaterial type={type} textureUrl={textureUrl} color={color} />
        ) : (
          <BasicMaterial type={type} color={color} />
        )}

        {/* Atmospheric rim-light glow for Earth, Venus, Mars */}
        <AtmosphericGlow planetId={data.id} radius={radius} />

        {hasRings && ringTextureUrl && (
          <SaturnRings radius={radius} ringTextureUrl={ringTextureUrl} />
        )}

        {moons && moons.map(moon => (
          <React.Fragment key={moon.id}>
            <OrbitPath radius={moon.distanceFromPlanet} />
            <Planet 
              data={moon} 
              onBodyClick={onBodyClick} 
              isMoon={true} 
            />
          </React.Fragment>
        ))}
      </mesh>
    </group>
  );
});

export default Planet;
