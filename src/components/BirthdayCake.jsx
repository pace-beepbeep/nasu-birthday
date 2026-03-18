import React from 'react';
import { motion } from 'framer-motion';

const BirthdayCake = () => {
  const [isBlown, setIsBlown] = React.useState(false);

  return (
    <div className="relative flex flex-col items-center">
      <motion.div 
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsBlown(!isBlown)}
        className="relative w-64 h-64 flex items-center justify-center cursor-pointer select-none group"
      >
        {/* Background glow when hovered */}
        <div className="absolute inset-0 bg-pink-500/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

        {/* Cake Base */}
        <motion.div 
          initial={{ scale: 0, y: 50 }}
          animate={{ scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
          className="relative"
        >
          {/* Bottom Layer - pink/blue gradient */}
          <div className="w-48 h-24 rounded-t-3xl shadow-xl border-b-8"
            style={{
              background: 'linear-gradient(135deg, #ec4899, #3b82f6)',
              borderColor: '#db2777'
            }}
          />
          {/* Top Layer */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-32 h-16 rounded-t-2xl shadow-lg border-b-[6px]"
            style={{
              background: 'linear-gradient(135deg, #f472b6, #60a5fa)',
              borderColor: '#ec4899'
            }}
          />
          
          {/* Candles */}
          <div className="absolute -top-20 left-1/2 -translate-x-1/2 flex gap-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="relative flex flex-col items-center">
                {/* Flame */}
                <motion.div 
                  initial={false}
                  animate={{ 
                    scale: isBlown ? 0 : [1, 1.2, 1],
                    opacity: isBlown ? 0 : [0.8, 1, 0.8],
                    rotate: isBlown ? 0 : [0, 5, -5, 0]
                  }}
                  transition={{ 
                    scale: { duration: 0.3 },
                    opacity: { duration: 0.3 },
                    rotate: { duration: 0.5, repeat: isBlown ? 0 : Infinity }
                  }}
                  className="w-4 h-6 rounded-full blur-[2px]"
                  style={{
                    background: 'linear-gradient(to top, #fbbf24, #f472b6)',
                    boxShadow: '0 0 15px rgba(244, 114, 182, 0.9)'
                  }}
                />
                {/* Wick/Candle */}
                <div className="w-2 h-8 bg-white rounded-full mt-[-2px]" />
              </div>
            ))}
          </div>

          {/* Drip/Frosting */}
          <div className="absolute top-0 left-0 w-full flex justify-around px-2">
            {[1,2,3,4,5].map(i => (
              <div key={i} className="w-4 h-8 rounded-full -mt-2 blur-[1px]"
                style={{ background: 'rgba(244, 114, 182, 0.7)' }}
              />
            ))}
          </div>
        </motion.div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-4 font-bold tracking-widest uppercase text-[10px] text-center px-4"
        style={{ color: 'rgba(244, 114, 182, 0.7)' }}
      >
        {isBlown ? (
          <span className="text-pink-400">Lilin sudah mati! ✨ Ketuk untuk nyalakan lagi</span>
        ) : (
          "Ketuk kue untuk tiup lilin ya! 🎂"
        )}
      </motion.div>
    </div>
  );
};

export default BirthdayCake;
