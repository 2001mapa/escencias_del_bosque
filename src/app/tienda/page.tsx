"use client";
import { useState, useMemo } from "react";
import { motion, Variants } from "framer-motion";
import ProductoCard from "../../components/ProductoCard";
import { productos } from "../../data/productos";

const categorias = [
  "Esencias",
  "Remedios",
  "Cuidado Facial",
];

const headerVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 1.2, ease: "easeOut" } 
  },
};

export default function TiendaPage() {
  const [categoria, setCategoria] = useState("");
  const [busqueda, setBusqueda] = useState("");

  const filtrados = useMemo(
    () =>
      productos.filter(
        (p) =>
          (categoria ? p.categoria === categoria : true) &&
          (busqueda
            ? p.nombre.toLowerCase().includes(busqueda.toLowerCase())
            : true),
      ),
    [categoria, busqueda],
  );

  return (
    <div className="w-full flex flex-col min-h-screen pt-[120px]">
      <section className="max-w-[1200px] mx-auto w-full px-[23px] sm:px-[30px] flex flex-col gap-[75px]">
        <div className="max-w-[1200px] mx-auto px-[23px] sm:px-[30px]">
          <motion.div initial="hidden" animate="visible" variants={headerVariants} className="flex flex-col items-start mb-[75px]">
            <div className="font-space-grotesk text-[8px] uppercase tracking-widest text-graphite mb-[11px]">
              ARCHIVO
            </div>
            <h1 className="font-suisse-intl font-light text-[45px] md:text-display leading-display text-ink-black mb-[23px]">
              Catálogo
            </h1>
            <div className="w-[45px] h-[1px] bg-ink-black mb-[45px]"></div>
            
            <div className="flex flex-col sm:flex-row justify-between items-start w-full gap-[23px]">
              <div className="flex flex-wrap gap-[11px]">
                <button
                  onClick={() => setCategoria("")}
                  className={`font-space-grotesk text-[12px] uppercase tracking-widest px-[23px] py-[11px] rounded-buttons border transition-colors ${!categoria ? "border-ink-black bg-ink-black text-pure-canvas" : "border-ink-black text-ink-black hover:bg-ink-black hover:text-pure-canvas"}`}
                >
                  Todos
                </button>
                {categorias.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setCategoria(cat)}
                    className={`font-space-grotesk text-[12px] uppercase tracking-widest px-[23px] py-[11px] rounded-buttons border transition-colors ${categoria === cat ? "border-ink-black bg-ink-black text-pure-canvas" : "border-ink-black text-ink-black hover:bg-ink-black hover:text-pure-canvas"}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
              <input
                type="text"
                placeholder="Buscar remedio..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="font-space-grotesk text-body px-[23px] py-[11px] rounded-buttons border border-ink-black w-full sm:w-[300px] bg-transparent focus:outline-none focus:bg-white/50 placeholder:text-graphite transition-colors"
              />
            </div>
          </motion.div>
          <div className="flex flex-col gap-[60px] md:gap-[120px] pb-[80px]">
            {filtrados.length > 0 ? (
              filtrados.map((p, i) => (
                <ProductoCard key={p.id} producto={p} index={i} />
              ))
            ) : (
              <p className="font-space-grotesk text-body text-graphite max-w-[45ch] text-center mx-auto py-[120px]">
                No encontramos remedios que coincidan con tu búsqueda en este momento.
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
