import React from 'react';
import { motion } from 'framer-motion';

const images = [
  { src: '/images/pic1.jpg', caption: 'Mirror Selfies', rotate: -6 },
  { src: '/images/pic9.jpg', caption: 'Forever', rotate: 4 },
  { src: '/images/pic7.jpg', caption: 'High School', rotate: -3 },
  { src: '/images/pic4.jpg', caption: 'Cheek Kisses', rotate: 5 },
  { src: '/images/pic5.jpg', caption: 'Us Always', rotate: -4 },
  { src: '/images/pic8.jpg', caption: 'The Beginning', rotate: 3 },
];

const PolaroidGallery = () => {
  return (
    <section className="py-32 bg-[#FAF7F2] text-[#2C2C2C] relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#2C2C2C 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.h2
          className="text-4xl md:text-5xl font-serif text-center mb-24 text-gold drop-shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
        >
          Cherished Memories
        </motion.h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-16 sm:gap-x-12 lg:gap-x-16">
          {images.map((img, i) => (
            <motion.div
              key={i}
              className="bg-white p-4 pb-12 shadow-[0_15px_35px_-5px_rgba(0,0,0,0.15)] hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.25)] relative cursor-pointer mx-auto w-full max-w-[300px] border border-gray-100"
              style={{ rotate: img.rotate }}
              initial={{ opacity: 0, scale: 0.8, rotate: img.rotate - 15, y: 50 }}
              whileInView={{ opacity: 1, scale: 1, rotate: img.rotate, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              whileHover={{ scale: 1.08, rotate: 0, zIndex: 30 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            >
              <div className="w-full aspect-square bg-gray-100 overflow-hidden mb-6 filter sepia-[0.3]">
                <img src={img.src} alt={img.caption} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
              </div>
              <p className="font-serif text-2xl text-center text-gray-600 font-medium tracking-wide" style={{ fontFamily: "'Playfair Display', serif", fontStyle: 'italic' }}>
                {img.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PolaroidGallery;
