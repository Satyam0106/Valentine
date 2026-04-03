import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RosePetals from './RosePetals';

const OpenLetter = ({ isOpen, onClose }) => {
  const [showPetals, setShowPetals] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShowPetals(true);
      // Petals continue falling for a few seconds after opening, then stop
      const timer = setTimeout(() => setShowPetals(false), 8000);
      return () => clearTimeout(timer);
    } else {
      setShowPetals(false);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {showPetals && <RosePetals />}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-full max-w-4xl bg-[#fdfbf7] rounded-xl shadow-2xl p-8 md:p-12 overflow-y-auto max-h-[90vh]"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 transition-colors duration-300"
                aria-label="Close letter"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <div className="flex flex-col md:flex-row gap-8 md:gap-12 items-center md:items-start text-gray-800">
                {/* Letter Text */}
                <div className="flex-1 w-full order-2 md:order-1 space-y-6">
                  <h3 className="text-3xl md:text-5xl font-script text-[#b56576] mb-6 drop-shadow-sm">
                    My love,
                  </h3>
                  <p className="text-lg md:text-xl leading-relaxed font-serif text-gray-700">
                    Every mile of the ocean between us only made the moment of your return more special...
                  </p>
                  <p className="text-lg md:text-xl leading-relaxed font-serif text-gray-700">
                    Watching the waves always reminded me of the distance, but knowing you were finally coming home turned the vast sea into a beautiful bridge. I've waited for this day with my whole heart.
                  </p>
                  <p className="text-lg md:text-xl leading-relaxed font-serif text-gray-700 pt-4">
                    Welcome back home. ❤️
                  </p>
                </div>

                {/* Polaroid */}
                <motion.div 
                  className="w-full max-w-[280px] order-1 md:order-2 shrink-0 bg-white p-4 pb-12 shadow-lg rounded-sm transform"
                  initial={{ rotate: 0 }}
                  animate={{ rotate: 3 }}
                  transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
                >
                  <div className="aspect-[3/4] bg-gray-200 overflow-hidden w-full relative">
                    <img 
                      src="/images/pic6.jpg" 
                      alt="Us" 
                      className="object-cover w-full h-full opacity-80"
                    />
                    {/* Placeholder tape */}
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 bg-white/40 backdrop-blur-sm shadow-sm rotate-[-2deg]"></div>
                  </div>
                  <div className="text-center mt-4 font-script text-xl text-gray-600">
                    You & Me
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default OpenLetter;
