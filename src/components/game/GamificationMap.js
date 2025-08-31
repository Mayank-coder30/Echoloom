
"use client";
import dynamic from 'next/dynamic';
import { useMemo } from 'react';

const MotionIsland = dynamic(
  () => import('./MotionIsland'),
  { ssr: false }
);

export default function GamificationMap({ unlockedIslands = [] }) {
  const islands = useMemo(() => [
    { name: 'Skull Island', pos: 'left-10 top-10', unlocked: unlockedIslands.includes('Skull Island') },
    { name: 'Emerald Cove', pos: 'right-10 top-32', unlocked: unlockedIslands.includes('Emerald Cove') },
    { name: 'Shadow Reef', pos: 'left-1/2 top-2/3', unlocked: unlockedIslands.includes('Shadow Reef') },
  ], [unlockedIslands]);
  return (
    <div className="relative w-full h-96 bg-pirateMap rounded-2xl overflow-hidden border-2 border-cyanGlow">
      {islands.map((island, i) => (
        <MotionIsland key={island.name} island={island} index={i} />
      ))}
    </div>
  );
}
