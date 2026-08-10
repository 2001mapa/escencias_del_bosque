"use client";
import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/57TU_NUMERO_AQUI?text=Hola%2C%20quiero%20m%C3%A1s%20informaci%C3%B3n"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-[90px] md:bottom-8 right-8 z-40 bg-pure-canvas text-ink-black border border-ink-black p-4 rounded-[22.5px] pulse-whatsapp"
      whileHover={{ scale: 1.05, backgroundColor: "#000000", color: "#ffffff" }}
      whileTap={{ scale: 0.95 }}
    >
      <FaWhatsapp className="text-2xl" />
    </motion.a>
  );
}
