export default function StoryCard({ story }) {
  return (
    <div className="bg-white shadow-md rounded-xl p-5 m-3 max-w-xs transition-transform hover:scale-105 hover:shadow-lg border-2 border-[#b6d6e7] relative">
      <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-16 h-10 bg-[#f5e6b2] rounded-b-2xl flex items-center justify-center shadow-md">
        <span className="text-2xl">🪙</span>
      </div>
      <h3 className="text-xl font-tarif-bold text-[#e7a6b6] mb-2 mt-6">{story.title}</h3>
      <p className="text-dark mb-2">{story.description}</p>
      <div className="flex justify-between text-[#b6d6e7] text-sm">
        <span>{story.language}</span>
        <span>{story.region}</span>
      </div>
      <div className="mt-2 text-[#bfe3c6] text-xs">{story.type}</div>
    </div>
  );
}
