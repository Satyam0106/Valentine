import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Plane } from 'lucide-react';

const HeroFlight = () => {
  const [complete, setComplete] = useState(false);

  return (
    <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden bg-romance-dark">
      {/* Background Starry Glow */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-900/10 rounded-full blur-3xl"></div>
      </div>

      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none pb-32">
        <motion.div
          className="relative w-full max-w-5xl h-64 md:h-96"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          {/* Flight Path SVG */}
          <svg className="w-full h-full" viewBox="0 0 1000 400" preserveAspectRatio="none">
            {/* Dashed faint path behind */}
            <path
              d="M 50,350 Q 300,100 500,200 T 950,50"
              fill="none"
              stroke="rgba(212, 175, 55, 0.15)"
              strokeWidth="3"
              strokeDasharray="12 12"
            />
            {/* Animated glowing path */}
            <motion.path
              d="M 50,350 Q 300,100 500,200 T 950,50"
              fill="none"
              stroke="#d4af37"
              strokeWidth="4"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 3.5, ease: "easeInOut" }}
              onAnimationComplete={() => setComplete(true)}
              style={{ filter: "drop-shadow(0 0 8px rgba(212,175,55,0.6))" }}
            />
          </svg>

          {/* Plane mimicking the flight path */}
          <motion.div
            className="absolute text-gold filter drop-shadow-lg"
            style={{ top: 0, left: 0 }}
            initial={{ x: '5%', y: '85%', rotate: 20 }}
            animate={{ x: '95%', y: '10%', rotate: -15 }}
            transition={{ duration: 3.5, ease: "easeInOut" }}
          >
            <Plane size={36} fill="currentColor" className="opacity-90" />
          </motion.div>
        </motion.div>
      </div>

      {/* Welcome Back Text Overlays */}
      <div className="relative z-20 flex flex-col items-center mt-32 text-center px-4">
        <motion.h1
          className="text-6xl md:text-8xl font-serif text-romance-light font-medium tracking-tight mb-6 drop-shadow-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: complete ? 1 : 0, y: complete ? 0 : 30 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
        >
          Welcome Back <span className="text-red-500 animate-pulse">❤️</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: complete ? 1 : 0 }}
          transition={{ duration: 2, delay: 0.5 }}
        >
          <p className="text-xl md:text-2xl text-gold/80 font-light tracking-[0.25em] uppercase">
            The wait is over .
          </p>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
        initial={{ opacity: 0 }}
        animate={{ opacity: complete ? 1 : 0 }}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent"
        ></motion.div>
      </motion.div>
    </section>
  );
};

export default HeroFlight;
