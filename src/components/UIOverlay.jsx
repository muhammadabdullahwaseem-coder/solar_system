import React from 'react';

// Reusable component for planetary statistics
function DataCard({ label, value }) {
  if (!value) return null;
  return (
    <div className="relative bg-white/5 p-4 rounded-xl border border-white/5 overflow-hidden group hover:bg-white/10 transition-colors">
      <div className="absolute top-0 left-0 w-1 h-full bg-cyan-400 opacity-50 shadow-[0_0_10px_cyan] group-hover:opacity-100 transition-opacity"></div>
      <h3 className="text-[10px] md:text-xs text-slate-400 uppercase tracking-[0.2em] font-bold mb-1 ml-2">{label}</h3>
      <p className="text-lg md:text-xl font-light tracking-wide text-cyan-50 ml-2">{value}</p>
    </div>
  );
}

// Right-side text details panel for the split-screen overlay
export default function UIOverlay({ body, onClose, onNext, onPrev }) {
  if (!body) return null;

  return (
    <div className="w-full h-full flex flex-col pt-10 px-10 text-slate-50 overflow-y-auto">
      
      <button 
        onClick={onClose}
        className="group flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/15 hover:border-white/30 transition-all duration-300 backdrop-blur-md cursor-pointer w-fit mb-8"
      >
        {/* Animated Arrow */}
        <span className="text-white/70 group-hover:text-white transform group-hover:-translate-x-1 transition-all duration-300">
          &larr;
        </span>
        
        {/* Button Text */}
        <span className="text-white/70 group-hover:text-white text-xs uppercase tracking-[0.2em] font-medium transition-colors duration-300">
          Back to System
        </span>
      </button>
      
      <div className="mb-10">
        <h2 className="text-5xl lg:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-cyan-100 to-blue-400 mb-4 drop-shadow-[0_0_20px_rgba(0,255,255,0.4)]">
          {body.name}
        </h2>
        <div className="flex items-center gap-4">
          <span className="inline-block px-4 py-1.5 text-xs font-bold tracking-[0.3em] uppercase border border-cyan-400/30 rounded-full text-cyan-300 bg-cyan-900/20 shadow-[0_0_15px_rgba(0,255,255,0.1)]">
            {body.type}
          </span>
          {body.moonsCount !== undefined && (
            <span className="text-xs font-medium tracking-[0.1em] text-slate-400">
              {body.moonsCount} {body.moonsCount === 1 ? 'Moon' : 'Moons'}
            </span>
          )}
        </div>

        {/* Directory Navigation */}
        <div className="flex items-center gap-4 mt-4">
          <button onClick={onPrev} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/20 transition-all text-white/70 hover:text-white cursor-pointer">
            &larr;
          </button>
          <span className="text-white/50 text-xs tracking-widest uppercase">Browse</span>
          <button onClick={onNext} className="w-10 h-10 flex items-center justify-center rounded-full bg-white/5 border border-white/10 hover:bg-white/20 transition-all text-white/70 hover:text-white cursor-pointer">
            &rarr;
          </button>
        </div>
      </div>

      <div className="space-y-8 flex-1">
        
        {/* Core metrics grid */}
        <div className="grid grid-cols-2 gap-4">
          <DataCard label="Dist. from Earth" value={body.distanceFromEarth} />
          <DataCard label="Radius" value={body.radiusKm} />
          <DataCard label="Avg Temp" value={body.averageTemp} />
          <DataCard label="Day Length" value={body.dayLength} />
        </div>

        <div>
           {body.orbitalPeriod && body.orbitalPeriod !== "N/A" && (
             <div className="mb-6 bg-white/5 p-4 rounded-xl border border-white/5 flex items-center justify-between">
               <span className="text-xs text-slate-400 uppercase tracking-[0.2em] font-bold">Orbital Period:</span>
               <span className="text-sm font-bold tracking-widest text-cyan-200">{body.orbitalPeriod}</span>
             </div>
          )}
          
          <h3 className="text-xs text-slate-500 uppercase tracking-[0.2em] font-bold mb-4">Core Overview</h3>
          <p className="text-base md:text-lg leading-relaxed text-slate-300/90 font-light">
            {body.description}
          </p>
        </div>
      </div>

      <div className="mt-8 py-8 border-t border-white/10 text-center text-slate-500 text-[10px] font-bold tracking-[0.3em] uppercase opacity-50">
      • Solar System
      </div>
    </div>
  );
}
