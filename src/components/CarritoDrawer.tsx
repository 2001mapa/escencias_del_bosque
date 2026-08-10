"use client";
import { useState, useEffect } from "react";
import { HiX, HiMinus, HiPlus, HiTrash, HiOutlineShoppingBag } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";
import { useCarritoContext } from "../context/CarritoContext";

export default function CarritoDrawer() {
  const {
    isOpen,
    setIsOpen,
    carrito,
    actualizarCantidad,
    eliminarProducto,
    total,
  } = useCarritoContext();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleWhatsAppCheckout = () => {
    let mensaje = "¡Hola! Me interesa hacer el siguiente pedido:\n\n";
    
    carrito.forEach(item => {
      mensaje += `- ${item.cantidad}x ${item.nombre} ($${item.precio.toLocaleString("es-CO")})\n`;
    });
    
    mensaje += `\nTotal estimado: $${total.toLocaleString("es-CO")}`;
    
    const textoCodificado = encodeURIComponent(mensaje);
    // const numeroWhatsApp = "584246043812";
    
    // Modo Portfolio / Demo
    alert(
      "🚀 MODO DEMOSTRACIÓN\n\n" +
      "En una tienda real, este botón abriría automáticamente el WhatsApp de tu negocio con el siguiente mensaje listo para enviar (ahorrando comisiones de pasarelas de pago):\n\n" +
      mensaje
    );
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-ink-black/40 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={isMobile ? { y: "100%" } : { x: "100%" }}
              animate={isMobile ? { y: 0 } : { x: 0 }}
              exit={isMobile ? { y: "100%" } : { x: "100%" }}
              transition={{ type: "tween", ease: "easeOut", duration: 0.5 }}
              className={`fixed bg-pure-canvas z-50 flex flex-col shadow-2xl max-w-[100vw] overflow-x-hidden ${
                isMobile 
                  ? "inset-x-0 bottom-0 h-[85vh] rounded-t-[30px] border-t border-mist" 
                  : "top-0 right-0 h-full w-full max-w-[400px] border-l border-ink-black"
              }`}
            >
              {/* Drag Handle for Mobile */}
              {isMobile && (
                <div className="w-full flex justify-center pt-[15px] pb-[5px]">
                  <div className="w-[40px] h-[4px] bg-mist rounded-full" />
                </div>
              )}

              <div className="flex items-center justify-between p-[23px] border-b border-mist">
                <h2 className="font-suisse-intl font-light text-[24px] leading-none text-ink-black">
                  Tu Archivo
                </h2>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-[11px] text-graphite hover:text-ink-black transition-colors"
                >
                  <HiX className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-[23px] flex flex-col gap-[23px]">
                {carrito.length === 0 ? (
                  <div className="text-center py-[60px] text-graphite font-space-grotesk text-body flex flex-col items-center gap-[11px]">
                    <HiOutlineShoppingBag className="w-12 h-12 text-mist" />
                    Tu archivo está vacío.
                  </div>
                ) : (
                  carrito.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-[15px] md:gap-[23px] items-center"
                    >
                      <img
                         src={item.imagen}
                        alt={item.nombre}
                        className="w-[70px] h-[70px] md:w-[83px] md:h-[83px] object-cover rounded-images border border-mist"
                      />
                      <div className="flex-1">
                        <h3 className="font-suisse-regular text-body text-ink-black mb-[4px]">
                          {item.nombre}
                        </h3>
                        <p className="font-space-grotesk text-[12px] text-graphite mb-[11px]">
                          ${item.precio.toLocaleString("es-CO")}
                        </p>
                        <div className="flex items-center gap-[11px]">
                          <button
                            onClick={() =>
                              actualizarCantidad(
                                item.id,
                                Math.max(1, item.cantidad - 1),
                              )
                            }
                            className="p-[4px] text-graphite hover:text-ink-black border border-mist rounded-full"
                          >
                            <HiMinus className="w-3 h-3" />
                          </button>
                          <span className="font-space-grotesk text-[12px] w-4 text-center">
                            {item.cantidad}
                          </span>
                          <button
                            onClick={() =>
                              actualizarCantidad(
                                item.id,
                                item.cantidad + 1,
                              )
                            }
                            className="p-[4px] text-graphite hover:text-ink-black border border-mist rounded-full"
                          >
                            <HiPlus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <button
                        onClick={() => eliminarProducto(item.id)}
                        className="text-graphite hover:text-ink-black p-[8px]"
                      >
                        <HiTrash className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>

              {carrito.length > 0 && (
                <div className="p-[23px] border-t border-mist bg-pure-canvas pb-[90px] md:pb-[23px]">
                  <div className="flex justify-between items-center mb-[23px] font-space-grotesk">
                    <span className="text-body text-graphite">Total</span>
                    <span className="text-body text-ink-black">
                      ${total.toLocaleString("es-CO")}
                    </span>
                  </div>
                  <button
                    onClick={handleWhatsAppCheckout}
                    className="w-full font-space-grotesk text-[12px] uppercase tracking-widest text-pure-canvas bg-eucalyptus rounded-buttons py-[15px] hover:bg-ink-black transition-colors shadow-lg"
                  >
                    Finalizar Compra
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
