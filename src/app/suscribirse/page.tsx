"use client";
import { motion } from "framer-motion";

export default function SuscribirsePage() {
  const trunkParams = {
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration: 1.5, ease: "easeOut", delay: 0.2 }
  };

  const branchParams = {
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration: 1.5, ease: "easeOut", delay: 1 }
  };
  
  const subBranchParams = {
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration: 1.5, ease: "easeOut", delay: 1.5 }
  };

  // Hoja botánica
  const leafPath = "M 0 0 C -10 -15, -15 -35, 0 -50 C 15 -35, 10 -15, 0 0 Z";
  const centralVein = "M 0 0 Q 0 -25, 0 -50";

  // Generador determinista para evitar errores de hidratación
  function mulberry32(a: number) {
    return function() {
      let t = a += 0x6D2B79F5;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    }
  }
  const rand = mulberry32(9876543);

  // Creador de cúmulos de hojas
  function generateCluster(cx: number, cy: number, count: number, radiusX: number, radiusY: number) {
    const cluster = [];
    for(let i=0; i<count; i++) {
      const angle = (rand() * Math.PI * 2);
      const rX = rand() * radiusX;
      const rY = rand() * radiusY;
      const x = cx + Math.cos(angle) * rX;
      const y = cy + Math.sin(angle) * rY;
      const rot = rand() * 360;
      cluster.push({ x, y, rot });
    }
    return cluster;
  }

  // Una masiva constelación de casi 170 hojas (La Gran Familia)
  const leaves = [
    ...generateCluster(500, 100, 40, 150, 100), // Centro gigante
    ...generateCluster(250, 80, 30, 150, 80),   // Centro-Izq
    ...generateCluster(750, 80, 30, 150, 80),   // Centro-Der
    ...generateCluster(100, 150, 20, 100, 80),  // Extremo Izq
    ...generateCluster(900, 150, 20, 100, 80),  // Extremo Der
    ...generateCluster(150, 250, 15, 80, 60),   // Ramas bajas Izq
    ...generateCluster(850, 250, 15, 80, 60),   // Ramas bajas Der
  ];

  return (
    <div className="w-full flex flex-col min-h-screen pt-[120px] relative bg-transparent overflow-hidden">
      
      {/* FONDO BOTÁNICO ANIMADO (El Árbol de la Familia) */}
      <div className="absolute inset-0 w-full h-full max-w-[1200px] mx-auto pointer-events-none z-0 flex items-center justify-center">
        <svg
          viewBox="0 0 1000 800"
          className="w-full h-full absolute top-1/2 -translate-y-1/2 opacity-70"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* RAÍCES PROFUNDAS (Representando el linaje y las bases) */}
          <motion.path d="M 100 800 C 250 780, 400 700, 450 500" fill="transparent" stroke="#778643" strokeWidth="2.5" strokeLinecap="round" {...trunkParams} />
          <motion.path d="M 300 800 C 400 750, 450 650, 480 500" fill="transparent" stroke="#778643" strokeWidth="2.5" strokeLinecap="round" {...trunkParams} />
          <motion.path d="M 900 800 C 750 780, 600 700, 550 500" fill="transparent" stroke="#778643" strokeWidth="2.5" strokeLinecap="round" {...trunkParams} />
          <motion.path d="M 700 800 C 600 750, 550 650, 520 500" fill="transparent" stroke="#778643" strokeWidth="2.5" strokeLinecap="round" {...trunkParams} />
          <motion.path d="M 500 800 L 500 500" fill="transparent" stroke="#778643" strokeWidth="3" strokeLinecap="round" {...trunkParams} />

          {/* TRONCO ANCHO Y MAJESTUOSO */}
          <motion.path d="M 450 500 C 470 350, 480 250, 490 200" fill="transparent" stroke="#778643" strokeWidth="3" strokeLinecap="round" {...trunkParams} />
          <motion.path d="M 550 500 C 530 350, 520 250, 510 200" fill="transparent" stroke="#778643" strokeWidth="3" strokeLinecap="round" {...trunkParams} />
          <motion.path d="M 500 500 L 500 200" fill="transparent" stroke="#778643" strokeWidth="3" strokeLinecap="round" {...trunkParams} />
          <motion.path d="M 480 500 C 490 350, 490 250, 495 200" fill="transparent" stroke="#778643" strokeWidth="2" strokeLinecap="round" {...trunkParams} />
          <motion.path d="M 520 500 C 510 350, 510 250, 505 200" fill="transparent" stroke="#778643" strokeWidth="2" strokeLinecap="round" {...trunkParams} />

          {/* RAMAS EXPLOSIVAS Y AMPLIAS (La red de la familia) */}
          <motion.path d="M 490 200 C 350 150, 150 150, 50 100" fill="transparent" stroke="#778643" strokeWidth="2" strokeLinecap="round" {...branchParams} />
          <motion.path d="M 495 200 C 400 100, 250 50, 150 0" fill="transparent" stroke="#778643" strokeWidth="2" strokeLinecap="round" {...branchParams} />
          <motion.path d="M 500 200 C 500 100, 500 50, 500 0" fill="transparent" stroke="#778643" strokeWidth="2" strokeLinecap="round" {...branchParams} />
          <motion.path d="M 505 200 C 600 100, 750 50, 850 0" fill="transparent" stroke="#778643" strokeWidth="2" strokeLinecap="round" {...branchParams} />
          <motion.path d="M 510 200 C 650 150, 850 150, 950 100" fill="transparent" stroke="#778643" strokeWidth="2" strokeLinecap="round" {...branchParams} />

          {/* SUB-RAMAS SECUNDARIAS */}
          <motion.path d="M 300 170 C 200 250, 100 250, 50 250" fill="transparent" stroke="#778643" strokeWidth="1.5" strokeLinecap="round" {...subBranchParams} />
          <motion.path d="M 250 85 C 150 100, 100 80, 50 50" fill="transparent" stroke="#778643" strokeWidth="1.5" strokeLinecap="round" {...subBranchParams} />
          <motion.path d="M 700 170 C 800 250, 900 250, 950 250" fill="transparent" stroke="#778643" strokeWidth="1.5" strokeLinecap="round" {...subBranchParams} />
          <motion.path d="M 750 85 C 850 100, 900 80, 950 50" fill="transparent" stroke="#778643" strokeWidth="1.5" strokeLinecap="round" {...subBranchParams} />

          {/* CIENTOS DE HOJAS (Comunidad) */}
          {leaves.map((leaf, index) => (
            <motion.g
              key={index}
              style={{ transformOrigin: `${leaf.x}px ${leaf.y}px`, transform: `translate(${leaf.x}px, ${leaf.y}px) rotate(${leaf.rot}deg)` }}
            >
              <motion.path
                d={leafPath}
                fill="transparent" stroke="#778643" strokeWidth="1.5" strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.2 }}
                transition={{ duration: 1, ease: "easeOut", delay: 2.5 + (index * 0.015) }}
              />
              <motion.path
                d={centralVein}
                fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.2 }}
                transition={{ duration: 1, ease: "easeOut", delay: 2.7 + (index * 0.015) }}
              />
            </motion.g>
          ))}
        </svg>
      </div>

      <section className="relative z-10 max-w-[600px] w-full mx-auto px-[23px] sm:px-[30px] flex-1 flex flex-col justify-center items-center pb-[10vh]">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="w-full bg-pure-canvas/30 backdrop-blur-sm p-[45px] rounded-[30px] border border-mist shadow-sm flex flex-col items-center text-center"
        >
          <span className="font-space-grotesk text-[10px] uppercase tracking-widest text-eucalyptus mb-[15px] block">El Círculo Interno</span>
          <h1 className="font-suisse-intl font-light text-[32px] md:text-[40px] text-ink-black mb-[20px] leading-snug">
            Únete a nuestra bitácora botánica
          </h1>
          <p className="font-space-grotesk text-[14px] text-graphite mb-[45px]">
            Recibe acceso anticipado a nuestras maceraciones limitadas y diarios de laboratorio directamente de nuestro invernadero a tu correo.
          </p>

          <form className="w-full flex flex-col gap-[15px]" onSubmit={(e) => e.preventDefault()}>
            <input
              type="text"
              placeholder="Tu nombre"
              className="w-full px-[20px] py-[15px] rounded-[15px] border border-mist bg-transparent focus:border-eucalyptus focus:bg-pure-canvas transition-colors outline-none font-space-grotesk text-[12px] placeholder:text-graphite text-center"
            />
            <input
              type="email"
              placeholder="Tu correo electrónico"
              className="w-full px-[20px] py-[15px] rounded-[15px] border border-mist bg-transparent focus:border-eucalyptus focus:bg-pure-canvas transition-colors outline-none font-space-grotesk text-[12px] placeholder:text-graphite text-center"
            />
            <button className="w-full bg-eucalyptus hover:bg-ink-black text-pure-canvas py-[15px] rounded-[15px] font-space-grotesk text-[12px] uppercase tracking-widest transition-colors mt-[15px]">
              Suscribirme
            </button>
          </form>
          <span className="font-space-grotesk text-[9px] text-graphite mt-[23px] uppercase tracking-widest opacity-70">
            Cero spam. Solo esencia pura.
          </span>
        </motion.div>
      </section>
    </div>
  );
}
