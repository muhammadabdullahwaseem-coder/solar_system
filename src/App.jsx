import React, { useState } from 'react';
import * as THREE from 'three';
import SolarSystem from './components/SolarSystem';
import UIOverlay from './components/UIOverlay';
import ErrorBoundary from './components/ErrorBoundary';

function App() {
  const [selectedBody, setSelectedBody] = useState(null);
  const [targetMesh, setTargetMesh] = useState(null);

  const handleBodySelect = (bodyData, mesh) => {
    setSelectedBody(bodyData);
    setTargetMesh(mesh || null);
  };

  const handleCloseOverlay = () => {
    setSelectedBody(null);
    setTargetMesh(null); // Reset camera target to Sun
  };

  return (
    <main className="w-screen h-screen overflow-hidden bg-black relative">
      
      {/* 3D Canvas Full Background */}
      <div className="absolute inset-0 z-0 bg-black">
        <ErrorBoundary>
          <SolarSystem onBodySelect={handleBodySelect} targetMesh={targetMesh} />
        </ErrorBoundary>

        {/* Global Title header visible centrally when no body selected */}
        <div className={`absolute top-8 pointer-events-none text-center z-10 w-full transition-all duration-1000 ease-out
            ${selectedBody ? 'opacity-0 scale-90 -translate-y-4' : 'opacity-100 scale-100 left-1/2 -translate-x-1/2'}`}>
          <h1 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-300 tracking-widest uppercase drop-shadow-[0_0_15px_rgba(0,255,255,0.6)]">
            Solar System Explorer
          </h1>
          <p className="text-cyan-200/70 text-xs md:text-sm mt-3 font-medium tracking-[0.2em] uppercase">
            Interactive 3D Map • Click any body to explore
          </p>
        </div>
      </div>

      {/* Split Screen Side Panel (Overlay right side) */}
      <div className={`absolute top-0 right-0 h-full w-full md:w-[45%] z-20 pointer-events-auto transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[-20px_0_50px_rgba(0,0,0,0.8)]
        ${selectedBody ? 'translate-x-0' : 'translate-x-full'}`}>
        <UIOverlay body={selectedBody} onClose={handleCloseOverlay} />
      </div>

    </main>
  );
}

export default App;
