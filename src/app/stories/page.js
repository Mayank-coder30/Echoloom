
"use client";
import Navbar from '@/components/ui/Navbar';
import StoryCard from '@/components/stories/StoryCard';
import { useEffect, useState } from 'react';

export default function StoriesPage() {
  const [stories, setStories] = useState([]);
  useEffect(() => {
    fetch('/api/stories').then(res => res.json()).then(setStories);
  }, []);
  return (
  <div className="min-h-screen bg-[#f9f6f1] text-dark">
      <Navbar />
      <main className="py-10 px-4">
        <h2 className="font-tarif-bold text-3xl text-[#e7a6b6] mb-6">Stories Archive</h2>
        <div className="flex flex-wrap gap-4">
          {stories.map(story => <StoryCard key={story._id} story={story} />)}
        </div>
      </main>
    </div>
  );
}
