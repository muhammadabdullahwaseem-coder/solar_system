import React, { useState } from 'react';
import SolarSystem from './components/SolarSystem';
import UIOverlay from './components/UIOverlay';
import PlanetViewer from './components/PlanetViewer';
import ErrorBoundary from './components/ErrorBoundary';
import { solarSystemData } from './solarSystemData';

function App() {
  const [selectedBody, setSelectedBody] = useState(null);

  const handleBodySelect = (bodyData) => {
    setSelectedBody(bodyData);
  };

  const handleCloseOverlay = () => {
    setSelectedBody(null);
  };

  const handleNextPlanet = () => {
    if (!selectedBody) return;
    const currentIndex = solarSystemData.findIndex(b => b.id === selectedBody.id);
    const nextIndex = (currentIndex + 1) % solarSystemData.length;
    setSelectedBody(solarSystemData[nextIndex]);
  };

  const handlePrevPlanet = () => {
    if (!selectedBody) return;
    const currentIndex = solarSystemData.findIndex(b => b.id === selectedBody.id);
    const prevIndex = (currentIndex - 1 + solarSystemData.length) % solarSystemData.length;
    setSelectedBody(solarSystemData[prevIndex]);
  };

  return (
    <main className="w-screen h-screen overflow-hidden bg-black relative">
      
      {/* 3D Canvas Full Background */}
      <div className="absolute inset-0 z-0 bg-black">
        <ErrorBoundary>
          <SolarSystem onBodySelect={handleBodySelect} />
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

      {/* Explore Directory Button (visible when no planet selected) */}
      {!selectedBody && (
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-50">
          <button 
            onClick={() => setSelectedBody(solarSystemData[0])} 
            className="px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/15 hover:border-white/30 transition-all duration-300 backdrop-blur-md text-white tracking-[0.2em] text-sm uppercase font-medium"
          >
            Explore Directory
          </button>
        </div>
      )}

      {/* Full-Screen Split-Screen Overlay */}
      {selectedBody && (
        <div className="absolute inset-0 z-50 flex flex-row bg-black/60 backdrop-blur-md">
          {/* Left Side: Massive 3D Viewer */}
          <div className="flex-1 relative h-full cursor-grab active:cursor-grabbing">
            <PlanetViewer data={selectedBody} />
          </div>

          {/* Right Side: Text Details Panel */}
          <div className="w-[450px] h-full bg-[#050810]/90 border-l border-white/10 overflow-y-auto flex flex-col shadow-2xl">
            <UIOverlay 
              body={selectedBody} 
              onClose={handleCloseOverlay} 
              onNext={handleNextPlanet}
              onPrev={handlePrevPlanet}
            />
          </div>
        </div>
      )}

    </main>
  );
}

export default App;
