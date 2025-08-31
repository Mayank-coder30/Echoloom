"use client";
import { motion } from 'framer-motion';

export default function MotionIsland({ island, index }) {
  return (
    <motion.div
      className={`absolute ${island.pos} w-24 h-24 flex items-center justify-center rounded-full border-4 ${island.unlocked ? 'border-goldAccent bg-cyanGlow' : 'border-purpleGlow bg-pirateBlack'} shadow-glowCyan`}
      initial={{ scale: 0 }}
      animate={{ scale: island.unlocked ? 1 : 0.7 }}
      transition={{ delay: index * 0.3 }}
    >
      <span className="font-pirate text-lg text-black">{island.name}</span>
    </motion.div>
  );
}