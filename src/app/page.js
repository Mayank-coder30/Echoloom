
"use client";
import FaqSection from '@/components/ui/FaqSection';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

export default function Home() {
  // Animate treasure chest lid
  const lidRef = useRef(null);
  useEffect(() => {
    if (lidRef.current) {
      lidRef.current.animate([
        { transform: 'rotateX(0deg)' },
        { transform: 'rotateX(-45deg)' },
        { transform: 'rotateX(0deg)' }
      ], {
        duration: 3000,
        iterations: Infinity
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#f9f6f1] flex flex-col items-center justify-center relative overflow-x-hidden pt-12">
      <main className="flex flex-col items-center justify-center py-8 px-2 relative z-10 w-full mt-10">
        {/* Hero Section with PPT theme collage */}
        <div className="relative w-full max-w-2xl flex flex-col items-center mb-10 animate-fadeIn">
          {/* Collage elements */}
          <div className="echo-grid absolute left-0 top-0 w-full h-24 z-0" style={{ backgroundPosition: '0 0' }}></div>
          <div className="echo-tape" style={{ left: '24px', top: '-14px' }}></div>
          <div className="echo-stamp" style={{ right: '18px', top: '18px' }}></div>
          <div className="bg-echo-paper p-10 pt-14 pb-10 w-full flex flex-col items-center relative z-10 shadow-lg" style={{ boxShadow: '0 4px 24px 0 rgba(60,40,10,0.10)' }}>
            <h1 className="font-tarif text-6xl md:text-7xl text-[#232323] text-center tracking-wider mb-2" style={{ fontWeight: 'bold', letterSpacing: '0.04em' }}>EchoLoom</h1>
            <p className="text-xl md:text-2xl text-[#232323] font-serif text-center mb-4" style={{ fontFamily: 'serif' }}>“the voices from the past”</p>

          </div>
        </div>

        {/* Call to Action Buttons */}
        <div className="flex flex-wrap gap-6 mb-12 animate-fadeIn delay-300">
          <Link href="/stories" className="bg-[#b6d6e7] text-[#232323] px-8 py-4 rounded-2xl font-bold shadow-md hover:bg-[#e7a6b6] hover:text-[#232323] text-xl transition-all duration-300 border-2 border-[#e2c7a7]">Browse Stories</Link>
          <Link href="/learn" className="bg-[#bfe3c6] text-[#232323] px-8 py-4 rounded-2xl font-bold shadow-md hover:bg-[#f5e6b2] hover:text-[#232323] text-xl transition-all duration-300 border-2 border-[#e2c7a7]">Start Learning</Link>
          <Link href="/game" className="bg-[#e7a6b6] text-[#232323] px-8 py-4 rounded-2xl font-bold shadow-md hover:bg-[#b6d6e7] hover:text-[#232323] text-xl transition-all duration-300 border-2 border-[#e2c7a7]">Play Adventure</Link>
        </div>

        {/* Glowing Pirate Map Section */}
        <div className="w-full max-w-3xl mx-auto mt-8 mb-8 p-8 rounded-3xl border-2 border-[#ece7df] bg-white/90 shadow-md relative animate-fadeIn delay-500">
          <h2 className="font-tarif text-3xl text-[#232323] mb-2 text-center">Why EchoLoom?</h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-6 text-lg text-[#232323]">
            <li className="flex items-center gap-3"><span className="text-[#b6d6e7] text-2xl">🗺️</span> Unlock lost stories & languages</li>
            <li className="flex items-center gap-3"><span className="text-[#e7a6b6] text-2xl">🏴‍☠️</span> Pirate-punk gamified learning</li>
            <li className="flex items-center gap-3"><span className="text-[#f5e6b2] text-2xl">🪙</span> Earn badges, points, and treasures</li>
            <li className="flex items-center gap-3"><span className="text-[#bfe3c6] text-2xl">🌍</span> Connect with global communities</li>
          </ul>
        </div>


        {/* Pirate Adventure Timeline Section */}
        <section className="w-full max-w-4xl mx-auto mt-20 mb-20 p-10 rounded-3xl border-2 border-[#ece7df] bg-white/90 shadow-md relative animate-fadeIn delay-700">
          <h2 className="font-tarif text-4xl text-[#232323] mb-10 text-center tracking-wide">Your Pirate Adventure</h2>
          <div className="flex flex-col md:flex-row gap-12 justify-between items-center">
            <div className="flex-1 flex flex-col gap-10">
              <div className="flex items-start gap-5">
                <span className="text-4xl text-goldAccent">🪙</span>
                <div>
                  <h3 className="font-tarif text-2xl text-black text-goldAccent mb-1">Find the Lost Treasures</h3>
                  <p className="text-gray-800 text-base">Discover rare stories, songs, and proverbs from endangered cultures, hidden like treasures across the globe. Every upload is a new gem in the vault.</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <span className="text-4xl text-cyanGlow">🗺️</span>
                <div>
                  <h3 className="font-tarif text-2xl text-black text-cyanGlow mb-1">Sail the Archive Map</h3>
                  <p className="text-gray-800 text-base">Navigate a glowing pirate map to unlock new islands, regions, and languages as you progress. Each island holds new stories and learning quests.</p>
                </div>
              </div>
              <div className="flex items-start gap-5">
                <span className="text-4xl text-purpleGlow">🏴‍☠️</span>
                <div>
                  <h3 className="font-tarif text-2xl text-black text-purpleGlow mb-1">Join the Crew</h3>
                  <p className="text-gray-800 text-base">Become a contributor, elder, or admin and help preserve your community’s voice for generations to come. Earn badges and rise on the leaderboard!</p>
                </div>
              </div>
            </div>
            <div className="flex-1 flex flex-col items-center">
              <div className="w-64 h-64 bg-[#f5e6b2]/40 rounded-2xl border-2 border-[#b6d6e7] shadow-md flex items-center justify-center relative">
                <span className="text-[5rem]">🏝️</span>
                <span className="absolute bottom-4 right-4 text-[#f5e6b2] text-2xl animate-pulse">✨</span>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="w-full max-w-4xl mx-auto mb-16 p-8 rounded-3xl border-2 border-[#ece7df] bg-white/90 shadow-md animate-fadeIn delay-700">
          <h2 className="font-tarif text-3xl text-[#232323] mb-6 text-center">Voices from the Vault</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#fffdfa] rounded-xl p-6 shadow-md border-2 border-[#f5e6b2] flex flex-col items-center">
              <span className="text-3xl mb-2">🧓</span>
              <p className="text-[#232323] italic mb-2">“EchoLoom helped our family preserve our grandmother’s stories. Now our children can learn their roots!”</p>
              <span className="text-[#f5e6b2] font-tarif">— Elder Reviewer</span>
            </div>
            <div className="bg-[#fffdfa] rounded-xl p-6 shadow-md border-2 border-[#b6d6e7] flex flex-col items-center">
              <span className="text-3xl mb-2">🎤</span>
              <p className="text-[#232323] italic mb-2">“I uploaded a folk song from my village and earned my first badge! The pirate map is so fun!”</p>
              <span className="text-[#b6d6e7] font-tarif">— Contributor</span>
            </div>
            <div className="bg-[#fffdfa] rounded-xl p-6 shadow-md border-2 border-[#e7a6b6] flex flex-col items-center">
              <span className="text-3xl mb-2">🏆</span>
              <p className="text-[#232323] italic mb-2">“The gamified learning made my students excited to practice our language every day.”</p>
              <span className="text-[#e7a6b6] font-tarif">— Language Teacher</span>
            </div>
          </div>
        </section>

        {/* Feature Highlights Section */}
        <section className="w-full max-w-4xl mx-auto mb-16 p-8 rounded-3xl border-2 border-[#ece7df] bg-white/90 shadow-md animate-fadeIn delay-700">
          <h2 className="font-tarif text-3xl text-[#232323] mb-6 text-center">Features at a Glance</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl text-[#f5e6b2]">🪙</span>
              <span className="font-tarif text-lg text-[#f5e6b2]">Earn Rewards</span>
              <span className="text-[#232323]/80 text-sm">Points, badges, and unlockable islands</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl text-[#b6d6e7]">🗺️</span>
              <span className="font-tarif text-lg text-[#b6d6e7]">Interactive Map</span>
              <span className="text-[#232323]/80 text-sm">Animated pirate map adventure</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl text-[#e7a6b6]">🤖</span>
              <span className="font-tarif text-lg text-[#e7a6b6]">AI Chatbot</span>
              <span className="text-[#232323]/80 text-sm">Practice with an AI pirate companion</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <span className="text-4xl text-[#bfe3c6]">🔒</span>
              <span className="font-tarif text-lg text-[#bfe3c6]">Family Vaults</span>
              <span className="text-[#232323]/80 text-sm">Private, invite-only story vaults</span>
            </div>
          </div>
        </section>

        {/* Call to Action Banner */}
        <section className="w-full max-w-2xl mx-auto mb-20 p-8 rounded-3xl border-2 border-[#ece7df] bg-white/95 shadow-md flex flex-col items-center gap-6 animate-fadeIn delay-700">
          <h2 className="font-tarif text-3xl text-[#232323] mb-2 text-center">Ready to Begin Your Quest?</h2>
          <p className="text-lg text-[#232323] text-center max-w-2xl">Sign up now and join the EchoLoom crew. Start preserving, learning, and playing your way through the world’s most precious stories!</p>
          <Link href="/auth/signup" className="bg-[#f5e6b2] text-[#232323] px-10 py-4 rounded-2xl font-bold shadow-md hover:bg-[#b6d6e7] hover:text-[#232323] text-xl transition-all duration-300 border-2 border-[#e2c7a7]">Join the Crew</Link>
        </section>


        {/* FAQ Section (at end of page) */}
        <FaqSection />

        {/* Footer with glowing effect */}
        <footer className="w-full text-center py-6 mt-8 text-[#b6d6e7] font-tarif text-lg animate-fadeIn delay-700">
          <span>© {new Date().getFullYear()} EchoLoom. Made with ❤️ by Mayank</span>
        </footer>
      </main>
    </div>
  );
}
