import React, { useState } from 'react';
import { motion } from 'framer-motion';
import OpenLetter from './OpenLetter';

const OceanVideo = () => {
  const [isLetterOpen, setIsLetterOpen] = useState(false);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black flex items-center justify-center">
      {/* Background Video */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover opacity-60 pointer-events-none"
      >
        <source src="https://www.pexels.com/download/video/26893780/" type="video/mp4" />
      </video>

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50 pointer-events-none"></div>

      {/* Centered Text */}
      <motion.div 
        className="relative z-10 text-center px-4 flex flex-col items-center gap-12"
        initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-20%' }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <h2 className="text-4xl md:text-6xl font-serif text-white tracking-wider drop-shadow-2xl font-light">
          From the sea… <span className="block mt-4 italic text-gold font-normal">back home.</span>
        </h2>
        
        {/* Open Letter Button */}
        <motion.button
          onClick={() => setIsLetterOpen(true)}
          className="px-8 py-3 rounded-full bg-[#f8f5f2]/90 text-[#b56576] font-serif text-lg md:text-xl font-medium shadow-[0_0_15px_rgba(248,245,242,0.3)] backdrop-blur-sm transition-colors hover:bg-white flex items-center gap-2"
          whileHover={{ scale: 1.05, boxShadow: "0px 0px 20px rgba(248,245,242,0.6)" }}
          whileTap={{ scale: 0.95 }}
        >
          Open Letter ❤️
        </motion.button>
      </motion.div>

      {/* Open Letter Overlay */}
      <OpenLetter isOpen={isLetterOpen} onClose={() => setIsLetterOpen(false)} />
    </section>
  );
};

export default OceanVideo;
