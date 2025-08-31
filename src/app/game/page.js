import Navbar from '@/components/ui/Navbar';
import GamificationMap from '@/components/game/GamificationMap';

export default function GamePage() {
  // For demo, unlockedIslands is hardcoded
  return (
    <div className="min-h-screen bg-pirateBlack text-white">
      <Navbar />
      <main className="py-10 px-4">
        <h2 className="font-pirate text-3xl text-cyanGlow mb-6">Language Adventure</h2>
        <GamificationMap unlockedIslands={['Skull Island']} />
      </main>
    </div>
  );
}
