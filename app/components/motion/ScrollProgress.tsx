import { motion, useScroll, useSpring } from "framer-motion";

/** Barra fina fija arriba que muestra cuánto de la página se recorrió. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 24, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-violet-500 via-blue-500 to-teal-400"
    />
  );
}
