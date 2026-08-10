"use client";
import { motion } from "framer-motion";
import {
  FaWhatsapp,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

export default function ContactoPage() {
  const drawParams = {
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration: 1.5, ease: "easeOut", delay: 0.2 }
  };

  const leafParams = {
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration: 1.5, ease: "easeOut", delay: 1 } // Leaves draw after the stems
  };

  return (
    <div className="w-full flex flex-col min-h-[90vh] pt-[120px] relative bg-transparent overflow-hidden">
      
      {/* FONDO BOTÁNICO ANIMADO */}
      <div className="absolute inset-0 w-full h-full max-w-[1200px] mx-auto pointer-events-none z-0 flex items-center justify-center">
        <svg
          viewBox="0 0 1000 800"
          className="w-full h-full absolute top-1/2 -translate-y-1/2"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Tallo Principal que sube y cruza por el centro exacto */}
          <motion.path
            d="M 500 800 C 450 700, 450 700, 500 600 C 550 450, 550 450, 500 300 C 450 150, 450 150, 500 0"
            fill="transparent" stroke="#778643" strokeWidth="1.5" strokeLinecap="round"
            {...drawParams}
          />

          {/* RAMA IZQUIERDA (hacia el formulario) nace desde el pixel exacto 500,600 */}
          <motion.path
            d="M 500 600 C 400 550, 350 450, 250 400"
            fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
            {...drawParams}
          />

          {/* HOJA IZQUIERDA (Detrás del formulario) */}
          <motion.g style={{ opacity: 0.15 }}>
            <motion.path
              d="M 250 400 C 150 250, -50 300, -100 400 C -50 500, 150 550, 250 400 Z"
              fill="transparent" stroke="#778643" strokeWidth="1.5" strokeLinecap="round"
              {...leafParams}
            />
            <motion.path
              d="M 250 400 Q 75 400, -100 400"
              fill="transparent" stroke="#778643" strokeWidth="1.5" strokeLinecap="round"
              {...leafParams}
            />
            <motion.path
              d="M 150 400 Q 100 330, 50 320"
              fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
              {...leafParams}
            />
            <motion.path
              d="M 100 400 Q 50 470, 0 480"
              fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
              {...leafParams}
            />
            <motion.path
              d="M 50 400 Q 0 350, -30 360"
              fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
              {...leafParams}
            />
          </motion.g>

          {/* RAMA DERECHA (Hacia la información de contacto) nace en 500,300 */}
          <motion.path
            d="M 500 300 C 600 250, 650 450, 750 500"
            fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
            {...drawParams}
          />

          {/* HOJA DERECHA (Detrás de la info) */}
          <motion.g style={{ opacity: 0.15 }}>
            <motion.path
              d="M 750 500 C 850 350, 1050 400, 1100 500 C 1050 600, 850 650, 750 500 Z"
              fill="transparent" stroke="#778643" strokeWidth="1.5" strokeLinecap="round"
              {...leafParams}
            />
            <motion.path
              d="M 750 500 Q 925 500, 1100 500"
              fill="transparent" stroke="#778643" strokeWidth="1.5" strokeLinecap="round"
              {...leafParams}
            />
            <motion.path
              d="M 850 500 Q 900 430, 950 420"
              fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
              {...leafParams}
            />
            <motion.path
              d="M 900 500 Q 950 570, 1000 580"
              fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
              {...leafParams}
            />
            <motion.path
              d="M 950 500 Q 1000 450, 1030 460"
              fill="transparent" stroke="#778643" strokeWidth="1" strokeLinecap="round"
              {...leafParams}
            />
          </motion.g>

        </svg>
      </div>

      <section className="max-w-[1200px] mx-auto w-full px-[23px] sm:px-[30px] flex flex-col gap-[75px] z-10">
        <div className="max-w-4xl mx-auto w-full">
          <motion.h1
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="font-suisse-intl font-light text-heading leading-heading text-ink-black text-center mb-[60px] uppercase tracking-widest"
          >
            Contacto
          </motion.h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-[60px]">
            
            {/* Formulario (Izquierda) */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="bg-pure-canvas/60 backdrop-blur-md p-[30px] rounded-[20px] border border-mist shadow-sm flex flex-col justify-center"
            >
              <h2 className="font-suisse-intl font-light text-[24px] mb-[30px] text-ink-black">Escríbenos</h2>
              <form className="space-y-[20px]" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="text"
                  placeholder="Nombre"
                  className="w-full px-[20px] py-[15px] rounded-buttons border border-mist bg-transparent focus:border-eucalyptus focus:bg-pure-canvas transition-colors outline-none font-space-grotesk text-[12px] placeholder:text-graphite"
                />
                <input
                  type="email"
                  placeholder="Correo"
                  className="w-full px-[20px] py-[15px] rounded-buttons border border-mist bg-transparent focus:border-eucalyptus focus:bg-pure-canvas transition-colors outline-none font-space-grotesk text-[12px] placeholder:text-graphite"
                />
                <textarea
                  placeholder="Mensaje"
                  rows={4}
                  className="w-full px-[20px] py-[15px] rounded-[15px] border border-mist bg-transparent focus:border-eucalyptus focus:bg-pure-canvas transition-colors outline-none font-space-grotesk text-[12px] resize-none placeholder:text-graphite"
                />
                <button className="w-full bg-eucalyptus hover:bg-ink-black text-pure-canvas py-[15px] rounded-buttons font-space-grotesk text-[12px] uppercase tracking-widest transition-colors mt-[10px]">
                  Enviar Mensaje
                </button>
              </form>
            </motion.div>

            {/* Info de Contacto (Derecha) */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.7 }}
              className="space-y-[45px] flex flex-col justify-center pl-0 md:pl-[30px]"
            >
              <div className="flex items-center gap-[23px] group">
                <div className="w-[50px] h-[50px] rounded-full border border-mist flex items-center justify-center bg-pure-canvas/60 backdrop-blur-sm group-hover:border-eucalyptus transition-colors">
                  <FaPhone className="text-ink-black text-lg" />
                </div>
                <div className="flex flex-col">
                  <span className="font-space-grotesk text-[10px] uppercase tracking-widest text-graphite mb-1">Teléfono</span>
                  <span className="font-suisse-intl text-[18px] text-ink-black">+57 300 123 4567</span>
                </div>
              </div>

              <div className="flex items-center gap-[23px] group">
                <div className="w-[50px] h-[50px] rounded-full border border-mist flex items-center justify-center bg-pure-canvas/60 backdrop-blur-sm group-hover:border-eucalyptus transition-colors">
                  <FaWhatsapp className="text-ink-black text-lg" />
                </div>
                <div className="flex flex-col">
                  <span className="font-space-grotesk text-[10px] uppercase tracking-widest text-graphite mb-1">WhatsApp</span>
                  <a href="#" className="font-suisse-intl text-[18px] text-ink-black hover:text-eucalyptus transition-colors">
                    Iniciar Chat Directo
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-[23px] group">
                <div className="w-[50px] h-[50px] rounded-full border border-mist flex items-center justify-center bg-pure-canvas/60 backdrop-blur-sm group-hover:border-eucalyptus transition-colors">
                  <FaEnvelope className="text-ink-black text-lg" />
                </div>
                <div className="flex flex-col">
                  <span className="font-space-grotesk text-[10px] uppercase tracking-widest text-graphite mb-1">Correo Electrónico</span>
                  <span className="font-suisse-intl text-[18px] text-ink-black">info@esenciasdelbosque.com</span>
                </div>
              </div>

              <div className="flex items-center gap-[23px] group">
                <div className="w-[50px] h-[50px] rounded-full border border-mist flex items-center justify-center bg-pure-canvas/60 backdrop-blur-sm group-hover:border-eucalyptus transition-colors">
                  <FaMapMarkerAlt className="text-ink-black text-lg" />
                </div>
                <div className="flex flex-col">
                  <span className="font-space-grotesk text-[10px] uppercase tracking-widest text-graphite mb-1">Ubicación</span>
                  <span className="font-suisse-intl text-[18px] text-ink-black">Medellín, Colombia</span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>
    </div>
  );
}
