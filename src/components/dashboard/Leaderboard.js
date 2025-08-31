export default function Leaderboard({ leaders }) {
  return (
    <div className="bg-pirateBlack border-2 border-goldAccent rounded-xl p-5 shadow-glowCyan max-w-md mx-auto">
      <h2 className="font-pirate text-2xl text-goldAccent mb-4">🏴‍☠️ Pirate Leaderboard</h2>
      <ol className="list-decimal pl-6">
        {leaders.map((user, i) => (
          <li key={user._id} className="text-cyanGlow mb-2 flex items-center gap-2">
            <span className="text-goldAccent font-bold">#{i + 1}</span> {user.name} <span className="ml-auto text-purpleGlow">{user.points} pts</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
