import React, { useState } from 'react';
import SolarSystem from './components/SolarSystem';
import UIOverlay from './components/UIOverlay';
import PlanetViewer from './components/PlanetViewer';
import ErrorBoundary from './components/ErrorBoundary';
import { solarSystemData } from './solarSystemData';

const bgMusic = new Audio('/sounds/deep_space.mp3');
bgMusic.loop = true;
bgMusic.volume = 0.15; // Keep the drone very subtle

const clickSound = new Audio('/sounds/ui_click.wav');
clickSound.volume = 0.4;

const whooshSound = new Audio('/sounds/whoosh.wav');
whooshSound.volume = 0.25;

function App() {
  const [selectedBody, setSelectedBody] = useState(null);

  const handleBodySelect = (bodyData) => {
    bgMusic.play().catch(() => {});
    whooshSound.currentTime = 0;
    whooshSound.play().catch(() => {});
    setSelectedBody(bodyData);
  };

  const handleCloseOverlay = () => {
    whooshSound.currentTime = 0;
    whooshSound.play().catch(() => {});
    setSelectedBody(null);
  };

  const handleNextPlanet = () => {
    if (!selectedBody) return;
    clickSound.currentTime = 0;
    clickSound.play().catch(() => {});
    const currentIndex = solarSystemData.findIndex(b => b.id === selectedBody.id);
    const nextIndex = (currentIndex + 1) % solarSystemData.length;
    setSelectedBody(solarSystemData[nextIndex]);
  };

  const handlePrevPlanet = () => {
    if (!selectedBody) return;
    clickSound.currentTime = 0;
    clickSound.play().catch(() => {});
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
          <h1 className="bg-gradient-to-b from-[#00d4ff] to-[#9d00ff] bg-clip-text text-transparent tracking-[0.2em] uppercase font-bold text-3xl md:text-5xl font-epic [filter:drop-shadow(0_0_8px_rgba(0,212,255,0.4))_drop-shadow(0_0_15px_rgba(157,0,255,0.3))]">
            Solar System Explorer
          </h1>
          <p className="text-white/60 bg-gradient-to-r from-[#00d4ff]/40 to-[#9d00ff]/40 bg-clip-text text-transparent tracking-[0.3em] text-[10px] md:text-xs uppercase font-medium mt-4 font-sans">
            Interactive 3D Map • Click any body to explore
          </p>
        </div>
      </div>

      {/* Explore Directory Button (visible when no planet selected) */}
      {!selectedBody && (
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-50">
          <button 
            onClick={() => {
              bgMusic.play().catch(() => {});
              whooshSound.currentTime = 0;
              whooshSound.play().catch(() => {});
              setSelectedBody(solarSystemData[0]);
            }} 
            className="group relative overflow-hidden px-6 py-3 md:px-8 md:py-4 rounded-full bg-violet-900/20 border border-violet-500/50 hover:bg-violet-800/40 hover:border-violet-300 transition-all duration-300 shadow-[0_0_15px_rgba(139,92,246,0.4)] hover:shadow-[0_0_30px_rgba(139,92,246,0.8)] backdrop-blur-md flex items-center gap-3 mx-auto"
          >
            <span className="text-[10px] md:text-xs tracking-wider uppercase font-bold relative z-10 text-violet-100 group-hover:text-white transition-colors">
              Explore Directory
            </span>
            <svg className="w-4 h-4 text-violet-300 group-hover:translate-x-1 transition-transform duration-300 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path>
            </svg>
            {/* Sweeping light glare effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600/0 via-violet-400/20 to-violet-600/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
          </button>
        </div>
      )}

      {/* Full-Screen Split-Screen Overlay */}
      {selectedBody && (
        <div className="absolute inset-0 z-50 flex flex-col md:flex-row pointer-events-none bg-black/60 backdrop-blur-md">
          {/* Left Side: Massive 3D Viewer */}
          <div className="w-full h-[45vh] md:h-full md:w-1/2 relative pointer-events-auto cursor-grab active:cursor-grabbing">
            <PlanetViewer data={selectedBody} />
          </div>

          {/* Right Side: Text Details Panel */}
          <div className="w-full h-[55vh] md:h-full md:w-1/2 flex flex-col p-6 md:p-16 overflow-y-auto pointer-events-auto bg-gradient-to-t from-black via-black/95 to-transparent md:bg-transparent">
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
