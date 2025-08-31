import Navbar from '@/components/ui/Navbar';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export default function StoryDetailPage() {
  const router = useRouter();
  const { id } = router.query;
  const [story, setStory] = useState(null);
  useEffect(() => {
    if (id) fetch(`/api/stories/${id}`).then(res => res.json()).then(setStory);
  }, [id]);
  if (!story) return <div className="text-white">Loading...</div>;
  return (
    <div className="min-h-screen bg-pirateBlack text-white">
      <Navbar />
      <main className="py-10 px-4 max-w-2xl mx-auto">
        <h2 className="font-pirate text-3xl text-cyanGlow mb-4">{story.title}</h2>
        <p className="mb-2 text-purpleGlow">{story.description}</p>
        <div className="mb-2 text-goldAccent">Language: {story.language} | Region: {story.region}</div>
        <div className="mb-2 text-cyanGlow">Type: {story.type}</div>
        <div className="mt-4">
          <h3 className="font-pirate text-xl text-goldAccent mb-2">Translations</h3>
          {/* Render translations here */}
        </div>
      </main>
    </div>
  );
}
