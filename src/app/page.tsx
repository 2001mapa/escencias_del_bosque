"use client";
import Link from "next/link";
import { motion, Variants } from "framer-motion";
import { productos } from "../data/productos";
import ProductoCard from "../components/ProductoCard";
import ConvergenceGallery from "../components/ConvergenceGallery";

const destacados = productos.slice(0, 4);

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
      delayChildren: 0.2,
    },
  },
};

const textVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 1.2, ease: "easeOut" } 
  },
};

const imageVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { 
    opacity: 1, 
    transition: { duration: 1.2, ease: "easeOut", delay: 1.2 } 
  },
};

export default function InicioPage() {
  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col justify-center max-w-[1200px] mx-auto px-[23px] sm:px-[30px] pt-[120px]">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full"
        >
          <motion.div variants={textVariants} className="font-space-grotesk text-[12px] uppercase tracking-widest text-eucalyptus mb-[23px]">
            AVAILABLE NOW
          </motion.div>
          <motion.div variants={imageVariants} className="md:hidden mb-[23px]">
            <img 
              src="/hero.png" 
              alt="Botanical detail" 
              className="w-[60px] h-[60px] object-cover rounded-cards"
            />
          </motion.div>
          <h1 className="font-suisse-intl font-light text-[45px] md:text-display leading-display text-eucalyptus mb-[38px] flex flex-wrap items-center">
            <motion.span variants={textVariants} className="block w-full md:w-auto">EL PODER DE</motion.span>
            <br className="hidden md:block" />
            <motion.span variants={imageVariants} className="hidden md:inline-flex items-center align-middle mx-[23px] my-[11px] md:my-0">
              <img 
                src="/hero.png" 
                alt="Botanical detail" 
                className="w-[60px] h-[60px] object-cover rounded-cards"
              />
            </motion.span>
            <motion.span variants={textVariants} className="block w-full md:w-auto">LA NATURALEZA</motion.span>
          </h1>
          
          <motion.div variants={textVariants} className="flex flex-col items-start gap-[30px] mt-[45px]">
            <p className="font-space-grotesk text-body leading-body text-graphite max-w-[45ch]">
              Un invernadero al amanecer. Remedios botánicos formulados con precisión para calmar la mente y el espíritu.
            </p>
            <Link
              href="/tienda"
              className="group font-space-grotesk text-[12px] uppercase tracking-widest text-ink-black bg-transparent border border-ink-black py-[11px] px-[23px] rounded-buttons hover:bg-ink-black hover:text-pure-canvas transition-colors flex items-center gap-[11px]"
            >
              Explorar Productos <span className="group-hover:translate-x-[4px] transition-transform">→→</span>
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Scroll Convergence Gallery */}
      <ConvergenceGallery />

      {/* Filosofía y Origen (Content Expansion) */}
      <section className="py-[60px] md:py-[120px] max-w-[1200px] mx-auto px-[23px] sm:px-[30px] border-t border-mist">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[60px] items-start">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <h2 className="font-suisse-intl font-light text-[32px] md:text-heading-sm leading-heading-sm text-ink-black mb-[23px]">
              La quietud embotellada.
            </h2>
            <p className="font-space-grotesk text-body text-graphite max-w-[45ch]">
              Creemos en el poder de la pausa. Cada esencia es un artefacto botánico extraído con lentitud, respetando los ritmos de la tierra para devolverle la calma a tu entorno. No hacemos cosmética, creamos atmósferas.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
            className="w-full aspect-[4/3] relative"
          >
            <img src="/lavanda.png" alt="Invernadero" className="w-full h-full object-cover rounded-cards border border-ink-black" />
          </motion.div>
        </div>
      </section>

      {/* Numbered Feature Row (Oevra Requirement) */}
      <section className="py-[60px] md:py-[120px] max-w-[1200px] mx-auto px-[23px] sm:px-[30px] border-t border-mist">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[60px] md:gap-[23px]">
          {[
            { num: "01.", title: "EXTRACCIÓN LENTA", text: "Maceramos nuestras hierbas durante 40 días en aceites portadores orgánicos, sin aplicar calor, protegiendo cada molécula aromática." },
            { num: "02.", title: "DESTILACIÓN", text: "Utilizamos alambiques de cobre tradicionales para obtener hidrolatos puros, conservando la firma energética de cada planta." },
            { num: "03.", title: "ENVASADO", text: "Cada botella es llenada a mano en nuestro invernadero, asegurando que el producto final no sea tocado por maquinaria industrial." }
          ].map((feature, i) => (
            <motion.div 
              key={feature.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, ease: "easeOut", delay: i * 0.2 }}
              className="flex flex-col gap-[11px]"
            >
              <span className="font-space-grotesk text-[12px] text-graphite">{feature.num}</span>
              <h3 className="font-space-grotesk text-[12px] uppercase tracking-widest text-ink-black mb-[11px]">{feature.title}</h3>
              <p className="font-suisse-regular text-body text-graphite">{feature.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Catálogo Section inline in home */}
      <section className="py-[60px] md:py-[120px] max-w-[1200px] mx-auto px-[23px] sm:px-[30px] flex flex-col gap-[75px]">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="flex flex-col items-start"
        >
          <div className="font-space-grotesk text-[8px] uppercase tracking-widest text-eucalyptus mb-[11px]">
            NUESTRO CATÁLOGO
          </div>
          <h2 className="font-suisse-intl font-light text-[32px] md:text-heading leading-heading text-eucalyptus mb-[23px]">
            Remedios
          </h2>
          <div className="w-[45px] h-[1px] bg-ink-black mb-[23px]"></div>
        </motion.div>

        <div className="flex flex-col gap-[75px]">
          {destacados.map((prod, idx) => (
            <ProductoCard key={prod.id} producto={prod} index={idx} />
          ))}
        </div>
      </section>
    </div>
  );
}
