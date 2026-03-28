import React from 'react';

// Reusable component for planetary statistics
function DataCard({ label, value }) {
  if (!value) return null;
  
  // Check if string has the separator formatting used for distance
  const isDistance = typeof value === 'string' && value.includes(' / ');
  
  return (
    <div className="relative bg-white/5 p-4 rounded-xl border border-white/5 overflow-hidden group hover:bg-white/10 transition-colors">
      <div className="absolute top-0 left-0 w-1 h-full bg-cyan-400 opacity-50 shadow-[0_0_10px_cyan] group-hover:opacity-100 transition-opacity"></div>
      <h3 className="text-[10px] text-white/50 tracking-widest uppercase mb-1 font-sans ml-2">{label}</h3>
      {isDistance ? (
        <p className="text-base md:text-lg text-white tracking-wide font-sans font-semibold ml-2">
          {value.split(' / ')[0]} 
          <span className="text-white/40 text-sm ml-2">/ {value.split(' / ')[1]}</span>
        </p>
      ) : (
        <p className="text-lg md:text-xl font-semibold text-white tracking-wide font-sans ml-2">{value}</p>
      )}
    </div>
  );
}

// Right-side text details panel for the split-screen overlay
export default function UIOverlay({ body, onClose, onNext, onPrev }) {
  if (!body) return null;

  return (
    <div className="w-full flex-1 flex flex-col text-slate-50">
      
      <button 
        onClick={onClose}
        className="group relative overflow-hidden flex items-center gap-3 px-6 py-4 md:py-3 rounded-full cursor-pointer w-fit mb-6 md:mb-8 bg-violet-900/20 border border-violet-500/50 hover:bg-violet-800/40 hover:border-violet-300 transition-all duration-300 shadow-[0_0_15px_rgba(139,92,246,0.4)] hover:shadow-[0_0_30px_rgba(139,92,246,0.8)] backdrop-blur-md"
      >
        <svg className="w-4 h-4 text-violet-300 group-hover:-translate-x-1 transition-transform duration-300 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
        </svg>
        <span className="text-[10px] md:text-xs tracking-wider uppercase font-bold relative z-10 text-violet-100 group-hover:text-white transition-colors duration-300">
          Back to System
        </span>
        <div className="absolute inset-0 bg-gradient-to-r from-violet-600/0 via-violet-400/20 to-violet-600/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
      </button>
      
      <div className="mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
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
          <button onClick={onPrev} className="group relative overflow-hidden w-12 h-12 md:w-10 md:h-10 flex items-center justify-center rounded-full cursor-pointer bg-violet-900/20 border border-violet-500/50 hover:bg-violet-800/40 hover:border-violet-300 transition-all duration-300 shadow-[0_0_15px_rgba(139,92,246,0.4)] hover:shadow-[0_0_30px_rgba(139,92,246,0.8)] backdrop-blur-md">
            <svg className="w-4 h-4 text-violet-300 group-hover:-translate-x-1 transition-transform duration-300 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"></path>
            </svg>
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600/0 via-violet-400/20 to-violet-600/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
          </button>
          <span className="text-white/50 text-xs tracking-widest uppercase">Browse</span>
          <button onClick={onNext} className="group relative overflow-hidden w-12 h-12 md:w-10 md:h-10 flex items-center justify-center rounded-full cursor-pointer bg-violet-900/20 border border-violet-500/50 hover:bg-violet-800/40 hover:border-violet-300 transition-all duration-300 shadow-[0_0_15px_rgba(139,92,246,0.4)] hover:shadow-[0_0_30px_rgba(139,92,246,0.8)] backdrop-blur-md">
            <svg className="w-4 h-4 text-violet-300 group-hover:translate-x-1 transition-transform duration-300 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
            </svg>
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600/0 via-violet-400/20 to-violet-600/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out"></div>
          </button>
        </div>
      </div>

      <div className="space-y-8 flex-1">
        
        {/* Core metrics grid */}
        <div className="grid grid-cols-2 gap-4">
          <DataCard label="DIST. FROM EARTH" value={body.distanceFromEarth} />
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
          
          <h3 className="text-[10px] text-white/50 tracking-widest uppercase mb-2 font-sans">Core Overview</h3>
          <p className="text-base md:text-lg leading-relaxed text-white/80 tracking-wide font-sans">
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
