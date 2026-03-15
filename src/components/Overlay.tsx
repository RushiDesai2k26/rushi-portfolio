"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Overlay() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Example mappings: 
  // Section 1: 0% to 20%
  const opacity1 = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.15], [0, -100]);

  // Section 2: 25% to 50%
  const opacity2 = useTransform(scrollYProgress, [0.25, 0.3, 0.45, 0.5], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.25, 0.45], [100, -100]);

  // Section 3: 55% to 80%
  const opacity3 = useTransform(scrollYProgress, [0.55, 0.6, 0.75, 0.8], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.55, 0.75], [100, -100]);

  return (
    <div ref={containerRef} className="absolute inset-0 z-10 w-full pointer-events-none">
      {/* 
        This div is sticky so it stays on screen, but we track the parent container (which is 500vh) 
        to move elements around through scrollYProgress.
      */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center px-6 md:px-24">
        
        {/* Section 1 - 0% */}
        <motion.div 
          style={{ opacity: opacity1, y: y1 }}
          className="absolute inset-0 flex flex-col items-center justify-center text-center"
        >
          <h1 className="text-5xl md:text-8xl font-bold tracking-tighter text-white drop-shadow-lg">
            Rushi Desai
          </h1>
          <p className="mt-4 text-xl md:text-3xl text-gray-300 font-light drop-shadow">
            Salesforce Developer
          </p>
        </motion.div>

        {/* Section 2 - 30% */}
        <motion.div 
          style={{ opacity: opacity2, y: y2 }}
          className="absolute inset-0 flex flex-col items-start justify-center px-6 md:px-24"
        >
          <h2 className="max-w-xl text-4xl md:text-7xl font-bold tracking-tight text-white drop-shadow-md leading-tight">
            Aspiring Salesforce Developer.
          </h2>
        </motion.div>

        {/* Section 3 - 60% */}
        <motion.div 
          style={{ opacity: opacity3, y: y3 }}
          className="absolute inset-0 flex flex-col items-end justify-center px-6 md:px-24 text-right"
        >
          <h2 className="max-w-xl text-4xl md:text-7xl font-bold tracking-tight text-white drop-shadow-md leading-tight text-right">
            Building scalable solutions.
          </h2>
        </motion.div>

      </div>
    </div>
  );
}
