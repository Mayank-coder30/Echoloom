
"use client";
import Navbar from '@/components/ui/Navbar';
import Leaderboard from '@/components/dashboard/Leaderboard';
import { useEffect, useState } from 'react';

export default function DashboardPage() {
  const [leaders, setLeaders] = useState([]);
  useEffect(() => {
    fetch('/api/game').then(res => res.json()).then(data => {
      if (Array.isArray(data)) setLeaders(data);
      else setLeaders([data]);
    });
  }, []);
  return (
    <div className="min-h-screen bg-pirateBlack text-white">
      <Navbar />
      <main className="py-10 px-4">
        <h2 className="font-pirate text-3xl text-cyanGlow mb-6">Admin Dashboard</h2>
        <Leaderboard leaders={leaders} />
      </main>
    </div>
  );
}
