"use client";
import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollIndicator() {
  const { scrollYProgress } = useScroll();
  
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 50,
    damping: 20,
    restDelta: 0.001
  });

  return (
    <div className="hidden md:flex fixed left-[23px] top-0 bottom-0 z-40 flex-col items-center justify-start pointer-events-none pt-[120px] pb-[45px]">
      {/* Línea que se llena dinámicamente con el scroll */}
      <div className="w-[1px] h-[120px] bg-mist relative mb-[23px]">
        <motion.div 
          className="absolute top-0 w-[1px] bg-ink-black origin-top"
          style={{ height: "100%", scaleY }}
        />
      </div>
      
      {/* Texto SCROLL rotado */}
      <div 
        className="font-system-sans text-[8px] uppercase tracking-widest text-ink-black" 
        style={{ writingMode: 'vertical-rl', transform: 'rotate(180deg)' }}
      >
        Scroll
      </div>
    </div>
  );
}
