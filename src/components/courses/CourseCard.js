export default function CourseCard({ course, progress }) {
  return (
    <div className="bg-pirateBlack border-2 border-cyanGlow rounded-xl p-5 m-3 max-w-xs shadow-glowPurple">
      <h3 className="text-lg font-pirate text-cyanGlow mb-2">{course.title}</h3>
      <p className="text-white mb-2">{course.description}</p>
      <div className="w-full bg-chestBrown rounded-full h-3 mb-2">
        <div className="bg-goldAccent h-3 rounded-full" style={{ width: `${progress}%` }}></div>
      </div>
      <div className="text-xs text-purpleGlow">{progress}% complete</div>
    </div>
  );
}
