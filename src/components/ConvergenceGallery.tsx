"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function ConvergenceGallery() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Path animations
  const stemLength = useTransform(smoothProgress, [0.1, 0.9], [0, 1]);
  const branch1Length = useTransform(smoothProgress, [0.2, 0.4], [0, 1]);
  const branch2Length = useTransform(smoothProgress, [0.4, 0.6], [0, 1]);
  const branch3Length = useTransform(smoothProgress, [0.55, 0.75], [0, 1]);
  const branch4Length = useTransform(smoothProgress, [0.7, 0.9], [0, 1]);

  // Component opacities & transforms
  const node1Opacity = useTransform(smoothProgress, [0.35, 0.45], [0, 1]);
  const node1Y = useTransform(smoothProgress, [0.35, 0.45], [20, 0]);

  const node2Opacity = useTransform(smoothProgress, [0.55, 0.65], [0, 1]);
  const node2Y = useTransform(smoothProgress, [0.55, 0.65], [20, 0]);

  const node3Opacity = useTransform(smoothProgress, [0.7, 0.8], [0, 1]);
  const node3Y = useTransform(smoothProgress, [0.7, 0.8], [20, 0]);

  const node4Opacity = useTransform(smoothProgress, [0.85, 0.95], [0, 1]);
  const node4Y = useTransform(smoothProgress, [0.85, 0.95], [20, 0]);

  const finalOpacity = useTransform(smoothProgress, [0.9, 1], [0, 1]);
  const finalScale = useTransform(smoothProgress, [0.9, 1], [0.8, 1]);

  // Leaf scales
  const leaf1Scale = useTransform(smoothProgress, [0.2, 0.3], [0, 1]);
  const leaf2Scale = useTransform(smoothProgress, [0.35, 0.45], [0, 1]);
  const leaf3Scale = useTransform(smoothProgress, [0.5, 0.6], [0, 1]);
  const leaf4Scale = useTransform(smoothProgress, [0.65, 0.75], [0, 1]);

  return (
    <div ref={containerRef} className="relative h-[350vh] w-full bg-transparent">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden pt-[100px] pb-[40px]">
        
        {/* SVG Wrapper */}
        <div className="relative w-full max-w-[1200px] h-full max-h-[800px]">
          <svg
            viewBox="0 0 1000 800"
            className="absolute inset-0 w-full h-full"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Main Stem (Organic Vine) */}
            <motion.path
              d="M 500 800 C 420 700, 580 600, 500 500 C 420 400, 580 300, 500 200 C 460 150, 500 120, 500 100"
              fill="transparent"
              stroke="#778643"
              strokeWidth="2.5"
              strokeLinecap="round"
              style={{ pathLength: stemLength }}
            />
            {/* Branch 1 (Left) */}
            <motion.path
              d="M 515 650 C 450 680, 350 620, 250 550"
              fill="transparent"
              stroke="#778643"
              strokeWidth="1.5"
              strokeLinecap="round"
              style={{ pathLength: branch1Length }}
            />
            {/* Branch 2 (Right) */}
            <motion.path
              d="M 485 500 C 550 540, 650 480, 750 400"
              fill="transparent"
              stroke="#778643"
              strokeWidth="1.5"
              strokeLinecap="round"
              style={{ pathLength: branch2Length }}
            />
            {/* Branch 3 (Left High) */}
            <motion.path
              d="M 515 350 C 460 380, 360 300, 280 250"
              fill="transparent"
              stroke="#778643"
              strokeWidth="1.5"
              strokeLinecap="round"
              style={{ pathLength: branch3Length }}
            />
            {/* Branch 4 (Right High) */}
            <motion.path
              d="M 490 250 C 540 280, 620 220, 720 180"
              fill="transparent"
              stroke="#778643"
              strokeWidth="1.5"
              strokeLinecap="round"
              style={{ pathLength: branch4Length }}
            />

            {/* Leaves */}
            <motion.path
              d="M 515 650 Q 540 640, 550 610 Q 520 620, 515 650"
              fill="#778643"
              style={{ scale: leaf1Scale, transformOrigin: "515px 650px" }}
            />
            <motion.path
              d="M 485 500 Q 460 490, 450 460 Q 480 470, 485 500"
              fill="#778643"
              style={{ scale: leaf2Scale, transformOrigin: "485px 500px" }}
            />
            <motion.path
              d="M 515 350 Q 540 340, 550 310 Q 520 320, 515 350"
              fill="#778643"
              style={{ scale: leaf3Scale, transformOrigin: "515px 350px" }}
            />
            <motion.path
              d="M 490 250 Q 465 240, 455 210 Q 485 220, 490 250"
              fill="#778643"
              style={{ scale: leaf4Scale, transformOrigin: "490px 250px" }}
            />
          </svg>

          {/* Fake Components / Nodes */}

          {/* Node 1 - Left Bottom */}
          <motion.div
            style={{ opacity: node1Opacity, y: node1Y }}
            className="absolute left-[5%] md:left-[15%] top-[65%] -translate-y-1/2 flex flex-col gap-[8px] md:gap-[15px] items-end text-right w-[140px] md:w-[200px]"
          >
            <div className="bg-transparent border border-ink-black rounded-cards p-[8px] md:p-[15px] shadow-none flex items-center justify-center bg-pure-canvas">
              <span className="font-space-grotesk text-[8px] md:text-[10px] uppercase tracking-widest text-eucalyptus text-center leading-tight">Maceración en frío</span>
            </div>
            <div>
              <h3 className="font-suisse-intl font-light text-[14px] md:text-[16px] text-ink-black mb-[2px] md:mb-[5px]">Extracción Pura</h3>
              <p className="font-space-grotesk text-[10px] md:text-[12px] text-graphite leading-tight">40 días de reposo sin alterar la estructura molecular.</p>
            </div>
          </motion.div>

          {/* Node 2 - Right Mid */}
          <motion.div
            style={{ opacity: node2Opacity, y: node2Y }}
            className="absolute right-[5%] md:right-[15%] top-[50%] -translate-y-1/2 flex flex-col gap-[8px] md:gap-[15px] items-start text-left w-[140px] md:w-[200px]"
          >
            <div className="bg-transparent border border-ink-black rounded-cards p-[8px] md:p-[15px] shadow-none flex flex-col gap-[6px] md:gap-[11px] bg-pure-canvas w-full">
              <span className="font-space-grotesk text-[8px] md:text-[10px] uppercase tracking-widest text-graphite">Perfil Botánico</span>
              <div className="h-[2px] w-full bg-mist relative">
                <div className="absolute left-0 top-0 h-full w-[60%] bg-eucalyptus"></div>
              </div>
              <span className="font-space-grotesk text-[8px] md:text-[10px] text-ink-black">Sinergia Activa: 60%</span>
            </div>
            <div>
              <h3 className="font-suisse-intl font-light text-[14px] md:text-[16px] text-ink-black mb-[2px] md:mb-[5px]">Terpenos Naturales</h3>
              <p className="font-space-grotesk text-[10px] md:text-[12px] text-graphite leading-tight">El aroma real, sin fracciones sintéticas.</p>
            </div>
          </motion.div>

          {/* Node 3 - Left High */}
          <motion.div
            style={{ opacity: node3Opacity, y: node3Y }}
            className="absolute left-[8%] md:left-[20%] top-[31%] -translate-y-1/2 flex flex-col gap-[8px] md:gap-[15px] items-end text-right w-[140px] md:w-[200px]"
          >
            <div className="w-[80px] md:w-[120px] aspect-square rounded-cards border border-ink-black overflow-hidden relative">
              <img src="/lavanda.png" alt="Ingrediente crudo" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="font-suisse-intl font-light text-[14px] md:text-[16px] text-ink-black mb-[2px] md:mb-[5px]">Cosecha Manual</h3>
              <p className="font-space-grotesk text-[10px] md:text-[12px] text-graphite leading-tight">Respetando los ciclos de la tierra y el rocío de la mañana.</p>
            </div>
          </motion.div>

          {/* Node 4 - Right High */}
          <motion.div
            style={{ opacity: node4Opacity, y: node4Y }}
            className="absolute right-[8%] md:right-[20%] top-[22%] -translate-y-1/2 flex flex-col gap-[8px] md:gap-[15px] items-start text-left w-[140px] md:w-[200px]"
          >
            <div className="bg-pure-canvas border border-ink-black rounded-[50px] px-[11px] md:px-[23px] py-[6px] md:py-[11px] shadow-none flex items-center justify-center">
              <span className="font-space-grotesk text-[8px] md:text-[10px] uppercase tracking-widest text-ink-black text-center leading-tight">Aromaterapia Integral</span>
            </div>
          </motion.div>

          {/* Final Node - Center Top */}
          <motion.div
            style={{ opacity: finalOpacity, scale: finalScale }}
            className="absolute left-1/2 top-[12%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-[11px] md:gap-[23px] text-center w-[220px] md:w-[300px]"
          >
            <div className="w-[60px] md:w-[80px] h-[90px] md:h-[120px] rounded-cards border border-ink-black overflow-hidden relative bg-mist">
              <img src="/hero.png" alt="Producto Final" className="w-full h-full object-cover" />
            </div>
            <div>
              <h3 className="font-suisse-intl font-light text-[18px] md:text-[24px] text-eucalyptus mb-[5px] md:mb-[11px]">La Unión Perfecta</h3>
              <p className="font-space-grotesk text-[10px] md:text-[12px] text-graphite leading-tight">El resultado final de una alquimia lenta. Cada elemento botánico convergiendo en un solo frasco.</p>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
