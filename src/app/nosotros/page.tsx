"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function NosotrosPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001,
  });

  // Tallo principal
  const vineLength = useTransform(smoothProgress, [0, 1], [0, 1]);

  // Hito 1 (Y=800)
  const branch1Length = useTransform(smoothProgress, [0.05, 0.2], [0, 1]);
  const hito1Opacity = useTransform(smoothProgress, [0.1, 0.25], [0, 1]);
  const leaf1Scale = useTransform(smoothProgress, [0.15, 0.25], [0, 1]);
  const text1Y = useTransform(smoothProgress, [0.1, 0.25], [50, 0]);

  // Hito 2 (Y=1600)
  const branch2Length = useTransform(smoothProgress, [0.3, 0.45], [0, 1]);
  const hito2Opacity = useTransform(smoothProgress, [0.35, 0.5], [0, 1]);
  const leaf2Scale = useTransform(smoothProgress, [0.4, 0.5], [0, 1]);
  const text2Y = useTransform(smoothProgress, [0.35, 0.5], [50, 0]);

  // Hito 3 (Y=2400)
  const branch3Length = useTransform(smoothProgress, [0.55, 0.7], [0, 1]);
  const hito3Opacity = useTransform(smoothProgress, [0.6, 0.75], [0, 1]);
  const leaf3Scale = useTransform(smoothProgress, [0.65, 0.75], [0, 1]);
  const text3Y = useTransform(smoothProgress, [0.6, 0.75], [50, 0]);

  // Hito 4 (Y=3200)
  const branch4Length = useTransform(smoothProgress, [0.8, 0.95], [0, 1]);
  const hito4Opacity = useTransform(smoothProgress, [0.85, 0.95], [0, 1]);
  const leaf4Scale = useTransform(smoothProgress, [0.85, 0.95], [0, 1]);
  const text4Y = useTransform(smoothProgress, [0.85, 0.95], [50, 0]);

  return (
    <div ref={containerRef} className="w-full flex flex-col relative h-[4000px] bg-transparent pt-[150px]">
      
      {/* MASTER SVG (Ecosistema Unificado) */}
      <div className="absolute inset-0 w-full h-full max-w-[1200px] mx-auto pointer-events-none z-0">
        <svg
          viewBox="0 0 1000 4000"
          className="w-full h-full"
          preserveAspectRatio="none"
        >
          {/* TALLO CENTRAL - Matemáticamente exacto en X=500 cada 800px */}
          <motion.path
            d="
              M 500 0 
              C 550 400, 550 400, 500 800 
              C 450 1200, 450 1200, 500 1600 
              C 550 2000, 550 2000, 500 2400 
              C 450 2800, 450 2800, 500 3200 
              C 550 3600, 550 3600, 500 4000
            "
            fill="transparent"
            stroke="#778643"
            strokeWidth="1.5"
            strokeLinecap="round"
            style={{ pathLength: vineLength }}
          />

          {/* RAMA 1 (Izquierda) */}
          <motion.path
            d="M 500 800 C 400 850, 350 700, 250 800"
            fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
            style={{ pathLength: branch1Length }}
          />
          {/* HOJA 1 (Dibujo Botánico) */}
          <motion.g
            style={{ opacity: 0.15 }}
          >
            {/* Contorno */}
            <motion.path
              d="M 250 800 C 150 650, -50 700, -100 800 C -50 900, 150 950, 250 800 Z"
              fill="transparent" stroke="#778643" strokeWidth="1.5" strokeLinecap="round"
              style={{ pathLength: leaf1Scale }}
            />
            {/* Vena Central */}
            <motion.path
              d="M 250 800 Q 75 800, -100 800"
              fill="transparent" stroke="#778643" strokeWidth="1.5" strokeLinecap="round"
              style={{ pathLength: leaf1Scale }}
            />
            {/* Venas Laterales */}
            <motion.path
              d="M 150 800 Q 100 730, 50 720"
              fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
              style={{ pathLength: leaf1Scale }}
            />
            <motion.path
              d="M 100 800 Q 50 870, 0 880"
              fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
              style={{ pathLength: leaf1Scale }}
            />
            <motion.path
              d="M 50 800 Q 0 750, -30 760"
              fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
              style={{ pathLength: leaf1Scale }}
            />
          </motion.g>

          {/* RAMA 2 (Derecha) */}
          <motion.path
            d="M 500 1600 C 600 1650, 650 1500, 750 1600"
            fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
            style={{ pathLength: branch2Length }}
          />
          {/* HOJA 2 (Dibujo Botánico) */}
          <motion.g
            style={{ opacity: 0.15 }}
          >
            {/* Contorno */}
            <motion.path
              d="M 750 1600 C 850 1450, 1050 1500, 1100 1600 C 1050 1700, 850 1750, 750 1600 Z"
              fill="transparent" stroke="#778643" strokeWidth="1.5" strokeLinecap="round"
              style={{ pathLength: leaf2Scale }}
            />
            {/* Vena Central */}
            <motion.path
              d="M 750 1600 Q 925 1600, 1100 1600"
              fill="transparent" stroke="#778643" strokeWidth="1.5" strokeLinecap="round"
              style={{ pathLength: leaf2Scale }}
            />
            {/* Venas Laterales */}
            <motion.path
              d="M 850 1600 Q 900 1530, 950 1520"
              fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
              style={{ pathLength: leaf2Scale }}
            />
            <motion.path
              d="M 900 1600 Q 950 1670, 1000 1680"
              fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
              style={{ pathLength: leaf2Scale }}
            />
            <motion.path
              d="M 950 1600 Q 1000 1550, 1030 1560"
              fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
              style={{ pathLength: leaf2Scale }}
            />
          </motion.g>

          {/* RAMA 3 (Izquierda) */}
          <motion.path
            d="M 500 2400 C 400 2450, 350 2300, 250 2400"
            fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
            style={{ pathLength: branch3Length }}
          />
          {/* HOJA 3 (Dibujo Botánico) */}
          <motion.g
            style={{ opacity: 0.15 }}
          >
            <motion.path
              d="M 250 2400 C 150 2250, -50 2300, -100 2400 C -50 2500, 150 2550, 250 2400 Z"
              fill="transparent" stroke="#778643" strokeWidth="1.5" strokeLinecap="round"
              style={{ pathLength: leaf3Scale }}
            />
            <motion.path
              d="M 250 2400 Q 75 2400, -100 2400"
              fill="transparent" stroke="#778643" strokeWidth="1.5" strokeLinecap="round"
              style={{ pathLength: leaf3Scale }}
            />
            <motion.path
              d="M 150 2400 Q 100 2330, 50 2320"
              fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
              style={{ pathLength: leaf3Scale }}
            />
            <motion.path
              d="M 100 2400 Q 50 2470, 0 2480"
              fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
              style={{ pathLength: leaf3Scale }}
            />
            <motion.path
              d="M 50 2400 Q 0 2350, -30 2360"
              fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
              style={{ pathLength: leaf3Scale }}
            />
          </motion.g>

          {/* RAMA 4 (Derecha) */}
          <motion.path
            d="M 500 3200 C 600 3250, 650 3100, 750 3200"
            fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
            style={{ pathLength: branch4Length }}
          />
          {/* HOJA 4 (Dibujo Botánico) */}
          <motion.g
            style={{ opacity: 0.15 }}
          >
            <motion.path
              d="M 750 3200 C 850 3050, 1050 3100, 1100 3200 C 1050 3300, 850 3350, 750 3200 Z"
              fill="transparent" stroke="#778643" strokeWidth="1.5" strokeLinecap="round"
              style={{ pathLength: leaf4Scale }}
            />
            <motion.path
              d="M 750 3200 Q 925 3200, 1100 3200"
              fill="transparent" stroke="#778643" strokeWidth="1.5" strokeLinecap="round"
              style={{ pathLength: leaf4Scale }}
            />
            <motion.path
              d="M 850 3200 Q 900 3130, 950 3120"
              fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
              style={{ pathLength: leaf4Scale }}
            />
            <motion.path
              d="M 900 3200 Q 950 3270, 1000 3280"
              fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
              style={{ pathLength: leaf4Scale }}
            />
            <motion.path
              d="M 950 3200 Q 1000 3150, 1030 3160"
              fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
              style={{ pathLength: leaf4Scale }}
            />
          </motion.g>

        </svg>
      </div>

      <div className="relative w-full max-w-[1200px] h-full mx-auto px-[23px] sm:px-[30px] z-10">
        
        {/* Título */}
        <div className="w-full text-center mt-[50px] absolute top-0 left-0">
          <h1 className="font-suisse-intl font-light text-[45px] md:text-heading leading-none md:leading-heading text-ink-black uppercase tracking-widest">
            Nuestra Filosofía
          </h1>
          <p className="font-space-grotesk text-[12px] text-graphite uppercase mt-4">Desciende para descubrir</p>
        </div>

        {/* CONTENEDOR HTML ABSOLUTO: Posicionado exactamente sobre las hojas del SVG */}
        
        {/* Hito 1: Y=800px, X=Izquierda */}
        <motion.div
          style={{ opacity: hito1Opacity, y: text1Y }}
          className="absolute left-0 lg:left-[5%] top-[800px] w-full max-w-[450px] px-[23px] lg:px-0 -translate-y-1/2 flex flex-col gap-[30px] items-start text-left"
        >
          <div className="w-full aspect-video rounded-cards border border-ink-black overflow-hidden bg-mist relative shadow-none">
            <img src="/lavanda.png" alt="El Origen" className="w-full h-full object-cover" />
          </div>
          <div>
            <span className="font-space-grotesk text-[10px] uppercase tracking-widest text-eucalyptus mb-[11px] block">01 / El Origen</span>
            <h2 className="font-suisse-intl font-light text-[24px] text-ink-black mb-[11px]">Un Invernadero al Amanecer</h2>
            <p className="font-space-grotesk text-[14px] text-graphite">
              Todo comenzó con la necesidad de encontrar silencio. Esencias del Bosque no nació como una marca, sino como un refugio. Cultivamos nuestras primeras plantas buscando la quietud que la ciudad nos había robado.
            </p>
          </div>
        </motion.div>

        {/* Hito 2: Y=1600px, X=Derecha */}
        <motion.div
          style={{ opacity: hito2Opacity, y: text2Y }}
          className="absolute right-0 lg:right-[5%] top-[1600px] w-full max-w-[450px] px-[23px] lg:px-0 -translate-y-1/2 flex flex-col gap-[30px] items-start text-left"
        >
          <div className="bg-transparent border border-ink-black rounded-cards p-[23px] shadow-none flex flex-col gap-[11px] w-full">
            <span className="font-space-grotesk text-[12px] uppercase tracking-widest text-ink-black">Tiempo de Maceración</span>
            <div className="h-[2px] w-full bg-mist relative mt-[11px]">
              <div className="absolute left-0 top-0 h-full w-full bg-eucalyptus"></div>
            </div>
            <div className="flex justify-between font-space-grotesk text-[10px] text-graphite">
              <span>Día 1</span>
              <span>Día 40</span>
            </div>
          </div>
          <div>
            <span className="font-space-grotesk text-[10px] uppercase tracking-widest text-eucalyptus mb-[11px] block">02 / El Método</span>
            <h2 className="font-suisse-intl font-light text-[24px] text-ink-black mb-[11px]">El Tiempo como Ingrediente</h2>
            <p className="font-space-grotesk text-[14px] text-graphite">
              La industria moderna acelera todo con calor y químicos. Nosotros no. Dejamos que la planta ceda sus propiedades al aceite portador durante 40 días exactos, sin forzar la química, protegiendo las moléculas frágiles.
            </p>
          </div>
        </motion.div>

        {/* Hito 3: Y=2400px, X=Izquierda */}
        <motion.div
          style={{ opacity: hito3Opacity, y: text3Y }}
          className="absolute left-0 lg:left-[5%] top-[2400px] w-full max-w-[450px] px-[23px] lg:px-0 -translate-y-1/2 flex flex-col gap-[30px] items-start text-left"
        >
           <div className="w-full aspect-[4/3] rounded-[100px] border border-ink-black overflow-hidden relative bg-mist shadow-none">
            <img src="/hero.png" alt="Consciencia" className="w-full h-full object-cover" />
          </div>
          <div>
            <span className="font-space-grotesk text-[10px] uppercase tracking-widest text-eucalyptus mb-[11px] block">03 / Cosecha</span>
            <h2 className="font-suisse-intl font-light text-[24px] text-ink-black mb-[11px]">Consciencia Botánica</h2>
            <p className="font-space-grotesk text-[14px] text-graphite">
              Recolectamos con las manos, respetando los ciclos lunares y la madurez de la tierra. Si cortas una planta estresada, su esencia transmitirá estrés. Es un intercambio sagrado.
            </p>
          </div>
        </motion.div>

        {/* Hito 4: Y=3200px, X=Derecha */}
        <motion.div
          style={{ opacity: hito4Opacity, y: text4Y }}
          className="absolute right-0 lg:right-[5%] top-[3200px] w-full max-w-[450px] px-[23px] lg:px-0 -translate-y-1/2 flex flex-col gap-[30px] items-start text-left"
        >
          <div className="border-t border-b border-mist py-[30px] flex items-center justify-center w-full shadow-none">
             <h3 className="font-suisse-intl font-light text-[24px] text-eucalyptus text-center leading-snug">
               "No hacemos cosmética,<br/>creamos atmósferas."
             </h3>
          </div>
          <div>
            <span className="font-space-grotesk text-[10px] uppercase tracking-widest text-eucalyptus mb-[11px] block">04 / Culminación</span>
            <h2 className="font-suisse-intl font-light text-[24px] text-ink-black mb-[11px]">El Arte de la Sinergia</h2>
            <p className="font-space-grotesk text-[14px] text-graphite">
              Un componente botánico aislado es potente, pero varios unidos en las proporciones correctas crean una entidad viva superior. Nuestras fórmulas son sinfonías aromáticas diseñadas para el espíritu humano.
            </p>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
