"use client";
import { motion, Variants } from "framer-motion";
import type { Producto } from "../types";
import { useCarritoContext } from "../context/CarritoContext";

interface Props {
  producto: Producto;
  index: number;
}

const cardVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 1.2, ease: "easeOut" } 
  },
};

export default function ProductoCard({ producto, index }: Props) {
  const { agregarProducto } = useCarritoContext();

  const isEven = index % 2 === 0;

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      className={`flex flex-col-reverse ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center md:items-end justify-between gap-[30px] md:gap-[60px] pb-[30px] md:pb-0 border-b border-mist md:border-none`}
    >
      <motion.div variants={itemVariants} className="w-full md:w-1/2 flex flex-col items-start pt-[15px] md:pt-[60px]">
        <div className="font-space-grotesk text-[8px] uppercase tracking-widest text-graphite mb-[11px]">
          {producto.categoria}
        </div>
        <h3 className="font-suisse-intl font-light text-[32px] md:text-heading-sm leading-heading-sm text-ink-black mb-[15px] md:mb-[23px]">
          {producto.nombre}
        </h3>
        <p className="font-space-grotesk text-body leading-body text-graphite mb-[23px] md:mb-[30px] max-w-[45ch]">
          {producto.descripcion}
        </p>
        
        <div className="flex flex-col md:flex-row w-full md:w-auto items-start md:items-end gap-[23px]">
          <p className="font-space-grotesk text-[16px] md:text-[14px] text-graphite flex-1 md:mb-[15px]">
            ${producto.precio.toLocaleString("es-CO")}
          </p>
          <div className="flex flex-col items-start md:items-end gap-[8px] md:gap-[4px] w-full md:w-auto">
            <span className="font-space-grotesk text-[10px] text-graphite uppercase">
              {producto.stock ? `Quedan ${producto.stock}` : 'Pocas unidades'}
            </span>
            <button
              onClick={() => agregarProducto(producto)}
              className="w-full md:w-auto group font-space-grotesk text-[12px] uppercase tracking-widest text-pure-canvas bg-eucalyptus hover:bg-ink-black py-[15px] md:py-[11px] px-[23px] rounded-buttons transition-colors flex items-center justify-center gap-[11px] shadow-sm"
            >
              Añadir <span className="group-hover:translate-x-[4px] transition-transform">→→</span>
            </button>
          </div>
        </div>
      </motion.div>

      <motion.div variants={itemVariants} className="w-full md:w-1/2 flex justify-center md:justify-end">
        <div className="relative aspect-square md:aspect-[4/5] w-full max-w-[100vw] sm:max-w-none md:max-w-[400px] rounded-none sm:rounded-images overflow-hidden border-y md:border border-mist md:border-ink-black md:-rotate-1 hover:rotate-0 transition-transform duration-1000 ease-out">
          <img
            src={producto.imagen}
            alt={producto.nombre}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
