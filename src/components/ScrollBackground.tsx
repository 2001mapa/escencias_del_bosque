"use client";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export default function ScrollBackground() {
  const { scrollYProgress } = useScroll();
  
  // Suavizamos el valor del scroll para que el fondo se mueva orgánicamente
  // sin cortes abruptos cuando el usuario haga scroll rápido.
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 40,
    damping: 20,
    restDelta: 0.001
  });

  // Transformamos el progreso (0 a 1) en posiciones porcentuales para el fondo.
  // El fondo se deslizará de arriba (0%) hacia abajo (100%).
  const bgPosY = useTransform(smoothScroll, [0, 1], ["0%", "100%"]);

  return (
    <motion.div
      className="fixed inset-0 -z-50 pointer-events-none"
      style={{
        // Aumentamos significativamente la opacidad del verde (0.55 y 0.20)
        // para satisfacer la petición de "más verde".
        backgroundImage: "radial-gradient(circle at 50% 50%, rgba(119,134,67,0.55) 0%, rgba(119,134,67,0.20) 45%, #ffffff 80%)",
        backgroundSize: "150% 200%",
        backgroundPositionX: "50%",
        backgroundPositionY: bgPosY,
      }}
    />
  );
}
