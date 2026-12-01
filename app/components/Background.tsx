import { motion, useScroll, useTransform } from "framer-motion";

/** Manchas de luz de fondo con parallax: se desplazan a distinta velocidad que el scroll. */
export function Background() {
  const { scrollYProgress } = useScroll();
  const violetY = useTransform(scrollYProgress, [0, 1], [0, 500]);
  const blueY = useTransform(scrollYProgress, [0, 1], [0, -500]);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden" aria-hidden="true">
      <motion.div style={{ y: violetY }} className="absolute top-[-10%] left-[-10%] w-[420px] h-[420px] md:w-[600px] md:h-[600px]">
        <motion.div
          animate={{ x: [0, 50, 0], scale: [1, 1.2, 1] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-full h-full rounded-full bg-violet-600/10 blur-[120px]"
        />
      </motion.div>
      <motion.div style={{ y: blueY }} className="absolute bottom-[-10%] right-[-10%] w-[360px] h-[360px] md:w-[500px] md:h-[500px]">
        <motion.div
          animate={{ x: [0, -40, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear", delay: 2 }}
          className="w-full h-full rounded-full bg-blue-600/10 blur-[120px]"
        />
      </motion.div>
    </div>
  );
}
