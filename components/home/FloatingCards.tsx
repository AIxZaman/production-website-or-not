"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { HERO_FLOATING_CARDS } from "@/lib/constants";

function FloatingCard({
  label,
  sublabel,
  x,
  y,
  rotateX,
  rotateY,
  delay,
}: (typeof HERO_FLOATING_CARDS)[number]) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 150, damping: 20 };
  const rotateXSpring = useSpring(useTransform(mouseY, [-0.5, 0.5], [rotateX + 8, rotateX - 8]), springConfig);
  const rotateYSpring = useSpring(useTransform(mouseX, [-0.5, 0.5], [rotateY - 8, rotateY + 8]), springConfig);

  return (
    <motion.div
      className="absolute hidden lg:block"
      style={{ left: "50%", top: "50%", x, y, rotateX: rotateXSpring, rotateY: rotateYSpring, perspective: 800 }}
      initial={{ opacity: 0, scale: 0.6, z: -100 }}
      animate={{ opacity: 1, scale: 1, z: 0 }}
      transition={{ type: "spring", stiffness: 120, damping: 18, delay }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
        mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
    >
      <motion.div
        className="glass gradient-border w-36 rounded-2xl p-4 shadow-xl shadow-accent/10"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 4 + delay * 2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
      >
        <div className="mb-2 flex h-8 w-8 items-center justify-center rounded-lg bg-accent/20">
          <div className="h-3 w-3 rounded-full bg-accent-glow" />
        </div>
        <p className="font-display text-sm font-semibold">{label}</p>
        <p className="text-xs text-muted">{sublabel}</p>
      </motion.div>
    </motion.div>
  );
}

export default function FloatingCards() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
      <div className="relative mx-auto h-full max-w-4xl">
        {HERO_FLOATING_CARDS.map((card) => (
          <div key={card.id} className="pointer-events-auto">
            <FloatingCard {...card} />
          </div>
        ))}
      </div>
    </div>
  );
}
