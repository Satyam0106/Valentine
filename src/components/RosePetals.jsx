import React from 'react';
import { motion } from 'framer-motion';

const RosePetals = () => {
  // Generate an array of petals with random properties
  const petals = Array.from({ length: 30 }).map((_, i) => {
    const randomX = Math.random() * 100; // 0 to 100vw
    const randomDelay = Math.random() * 2; // 0 to 2s
    const randomDuration = 5 + Math.random() * 5; // 5 to 10s
    const randomSize = 10 + Math.random() * 20; // 10px to 30px
    const randomRotation = Math.random() * 360;

    return {
      id: i,
      x: randomX,
      delay: randomDelay,
      duration: randomDuration,
      size: randomSize,
      rotation: randomRotation,
    };
  });

  return (
    <div className="fixed inset-0 pointer-events-none z-[60] overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          className="absolute top-[-50px] bg-[#d73f61] rounded-tl-full rounded-br-full opacity-80"
          style={{
            left: `${petal.x}vw`,
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            boxShadow: 'inset 0 0 10px rgba(0,0,0,0.1)',
          }}
          initial={{ y: -50, rotate: petal.rotation, opacity: 0 }}
          animate={{
            y: '110vh',
            rotate: petal.rotation + 360,
            opacity: [0, 0.8, 0.8, 0],
            x: `calc(${petal.x}vw + ${Math.random() > 0.5 ? 50 : -50}px)`,
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            ease: "easeInOut",
            repeat: Infinity,
            repeatType: "loop",
          }}
        />
      ))}
    </div>
  );
};

export default RosePetals;
