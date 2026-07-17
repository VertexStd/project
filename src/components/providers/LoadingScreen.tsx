"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

/**
 * An elegant first-paint loading veil. Shows once per session, revealing the
 * wordmark with a gold sweep before curtaining away.
 */
export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (sessionStorage.getItem("lumiere.loaded")) {
      setVisible(false);
      return;
    }
    const timer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem("lumiere.loaded", "1");
    }, 2100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="bg-canvas fixed inset-0 z-[10000] flex flex-col items-center justify-center"
          initial={{ opacity: 1 }}
          exit={{
            clipPath: "inset(0 0 100% 0)",
            transition: { duration: 0.9, ease: [0.76, 0, 0.24, 1] },
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <span className="eyebrow">Maison de Beauté</span>
            <h1 className="font-display text-espresso mt-4 text-6xl tracking-tight md:text-8xl">
              LUMIÈRE
            </h1>
          </motion.div>
          <div className="bg-line mt-10 h-px w-48 overflow-hidden">
            <motion.div
              className="gradient-gold h-full"
              initial={{ x: "-100%" }}
              animate={{ x: "0%" }}
              transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
