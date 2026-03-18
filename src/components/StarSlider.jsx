import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue } from 'framer-motion';
import { Star, Sparkles, Crosshair } from 'lucide-react';

const Heart = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"/>
  </svg>
);

const getStarVertices = (outerRadius, innerRadius) => {
  const points = [];
  for (let i = 0; i < 10; i++) {
    const angle = (i * Math.PI) / 5 - Math.PI / 2;
    const r = i % 2 === 0 ? outerRadius : innerRadius;
    points.push({ x: r * Math.cos(angle), y: r * Math.sin(angle) });
  }
  return points;
};

const StarSlider = ({ onStart }) => {
  const [selectedYear, setSelectedYear] = useState(2007);
  const [showOtherYearInput, setShowOtherYearInput] = useState(false);
  const [customYear, setCustomYear] = useState('');
  const containerRef = useRef(null);
  
  const dragX = useMotionValue(0);
  const dragY = useMotionValue(0);

  const starConfig = useMemo(() => {
    const v = getStarVertices(140, 60);
    const yearPosMap = {
      2003: v[6],
      2004: v[8],
      2005: v[0],
      2006: v[2],
      2007: v[4],
    };
    const starPath = `M ${v[0].x} ${v[0].y} L ${v[4].x} ${v[4].y} L ${v[8].x} ${v[8].y} L ${v[2].x} ${v[2].y} L ${v[6].x} ${v[6].y} Z`;
    return { yearPosMap, starPath, vertices: v };
  }, []);

  const handleDrag = (_, info) => {
    const x = info.offset.x;
    const y = info.offset.y;
    
    const distance = Math.sqrt(x * x + y * y);
    const maxRadius = 60;
    
    if (distance > maxRadius) {
      const ratio = maxRadius / distance;
      dragX.set(x * ratio);
      dragY.set(y * ratio);
    } else {
      dragX.set(x);
      dragY.set(y);
    }
    
    const angle = Math.atan2(y, x) * (180 / Math.PI);
    
    let nearestYear = selectedYear;
    let minDiff = Infinity;

    Object.entries(starConfig.yearPosMap).forEach(([year, pos]) => {
      const vAngle = Math.atan2(pos.y, pos.x) * (180 / Math.PI);
      let diff = Math.abs(angle - vAngle);
      if (diff > 180) diff = 360 - diff;
      
      if (diff < minDiff) {
        minDiff = diff;
        nearestYear = parseInt(year);
      }
    });

    const dist = Math.sqrt(x*x + y*y);
    if (dist > 30) {
      setSelectedYear(nearestYear);
    }
  };

  const handleStart = () => {
    onStart(selectedYear);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 overflow-hidden relative select-none">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="z-10 text-center mb-6"
      >
        <h1 className="text-5xl font-black mb-1 bg-linear-to-b from-pink-300 via-pink-500 to-blue-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(236,72,153,0.5)]">
          BINTANG EDA ✨
        </h1>
        <p className="text-pink-200/60 tracking-[0.2em] uppercase text-[10px] font-bold">
          "Geser Analog untuk Memilih Tahun"
        </p>
      </motion.div>

      <div className="relative w-full max-w-2xl h-[380px] flex items-center justify-center" ref={containerRef}>
        {/* SVG Star Shape */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="-200 -200 400 400">
           <motion.path 
             d={starConfig.starPath}
             fill="rgba(236,72,153,0.05)"
             stroke="rgba(236,72,153,0.25)"
             strokeWidth="2"
             initial={{ pathLength: 0, opacity: 0 }}
             animate={{ pathLength: 1, opacity: 1 }}
             transition={{ duration: 1.5 }}
           />
           <motion.path 
             d={starConfig.starPath}
             fill="none"
             stroke="rgba(96,165,250,0.12)"
             strokeWidth="6"
             initial={{ pathLength: 0, opacity: 0 }}
             animate={{ pathLength: 1, opacity: 1 }}
             transition={{ duration: 2, delay: 0.5 }}
           />
        </svg>

        {/* Heart Constellation Accents */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 pointer-events-none"
        >
          <div className="absolute top-10 left-10 opacity-20 transform -rotate-12">
            <Heart className="w-8 h-8 text-pink-400" />
          </div>
          <div className="absolute bottom-20 right-10 opacity-20 transform rotate-45">
            <Heart className="w-12 h-12 text-blue-400" />
          </div>
        </motion.div>

        {/* Central Analog Base */}
        <div className="absolute w-32 h-32 rounded-full border-2 border-pink-500/20 bg-pink-500/5 flex items-center justify-center">
           <div className="w-24 h-24 rounded-full border border-blue-400/10 animate-pulse" />
        </div>

        {/* Draggable Handle */}
        <motion.div
          drag
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          dragElastic={0.8}
          onDrag={handleDrag}
          style={{ x: dragX, y: dragY }}
          whileDrag={{ scale: 1.1 }}
          className="absolute z-20 w-16 h-16 bg-white rounded-full shadow-[0_0_40px_rgba(236,72,153,0.8)] cursor-grab active:cursor-grabbing flex items-center justify-center text-pink-500 border-4 border-pink-400/30"
        >
          <div className="relative">
             <Crosshair className="w-8 h-8" />
             <div className="absolute inset-0 w-full h-full bg-pink-500/20 blur-xl rounded-full" />
          </div>
        </motion.div>

        {/* Year Stars */}
        {Object.entries(starConfig.yearPosMap).map(([year, pos]) => (
          <motion.div
            key={year}
            style={{ 
              left: `calc(50% + ${pos.x}px)`, 
              top: `calc(50% + ${pos.y}px)` 
            }}
            className="absolute -translate-x-1/2 -translate-y-1/2"
          >
            <div className={`relative flex flex-col items-center
                ${selectedYear === parseInt(year) ? 'scale-125' : 'scale-100 opacity-40'} transition-all duration-500`}
            >
              <div className={`p-1.5 rounded-full
                ${selectedYear === parseInt(year) 
                  ? 'bg-pink-500 shadow-[0_0_30px_rgba(236,72,153,1)]' 
                  : 'bg-white/10'}`}
              >
                 <Star 
                   className={`w-5 h-5 ${selectedYear === parseInt(year) ? 'text-white' : 'text-pink-400/50'}`} 
                   fill={selectedYear === parseInt(year) ? "white" : "none"}
                 />
              </div>

              <div className={`absolute -top-7 font-black text-sm
                ${selectedYear === parseInt(year) ? 'text-white opacity-100' : 'text-pink-400/20 opacity-0'} transition-opacity`}
              >
                {year}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div 
        className="mt-4 z-10 flex flex-col items-center gap-4"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="flex flex-col items-center gap-0.5">
           <span className="text-pink-400/50 text-[8px] tracking-[0.4em] uppercase font-bold">Orbit Terpilih</span>
           <div className="text-5xl font-black text-white drop-shadow-[0_0_10px_rgba(236,72,153,0.8)]">
              {selectedYear}
           </div>
        </div>

        <motion.button
          onClick={handleStart}
          whileHover={{ scale: 1.05, boxShadow: "0 0 60px rgba(236,72,153,0.6)" }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-pink-500 to-blue-500 text-white px-16 py-3 rounded-full text-xl font-black shadow-2xl flex items-center gap-3 group transition-all"
        >
          MULAI
          <Sparkles className="w-5 h-5 animate-pulse" />
        </motion.button>

        <button 
          onClick={() => setShowOtherYearInput(true)}
          className="text-pink-400/50 hover:text-pink-400 text-sm font-bold tracking-widest uppercase transition-colors"
        >
          Bukan Tahun Ini? [Klik Sini]
        </button>
      </motion.div>

      <AnimatePresence>
        {showOtherYearInput && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="glass-card p-10 max-w-sm w-full flex flex-col gap-6 text-center"
            >
              <div className="flex justify-center">
                 <Sparkles className="text-pink-400 w-10 h-10 animate-pulse" />
              </div>
              <h3 className="text-2xl font-bold bg-linear-to-b from-pink-300 to-blue-400 bg-clip-text text-transparent">
                Input Tahun Orbit
              </h3>
              <div className="relative">
                <input 
                  type="number"
                  placeholder="Contoh: 1998"
                  value={customYear}
                  onChange={(e) => setCustomYear(e.target.value)}
                  className="w-full bg-white/5 border border-pink-500/30 rounded-xl px-4 py-4 text-center text-3xl font-black text-white focus:outline-none focus:border-pink-500 transition-all"
                  autoFocus
                />
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => setShowOtherYearInput(false)}
                  className="flex-1 py-3 rounded-xl bg-white/5 text-gray-400 hover:bg-white/10 transition-colors"
                >
                  Batal
                </button>
                <button 
                  onClick={() => {
                    if (customYear && !isNaN(customYear)) {
                      setSelectedYear(parseInt(customYear));
                      setShowOtherYearInput(false);
                    }
                  }}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-blue-500 text-white font-bold"
                >
                  Terapkan
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Galaxy Decorations */}
      <div className="fixed inset-0 pointer-events-none">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-pink-600/5 rounded-full blur-[150px] animate-pulse" />
         <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[120px]" />
      </div>
    </div>
  );
};

export default StarSlider;
