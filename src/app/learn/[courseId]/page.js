import Navbar from '@/components/ui/Navbar';
import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

export default function CourseDetailPage() {
  const router = useRouter();
  const { courseId } = router.query;
  const [course, setCourse] = useState(null);
  useEffect(() => {
    if (courseId) fetch(`/api/courses/${courseId}`).then(res => res.json()).then(setCourse);
  }, [courseId]);
  if (!course) return <div className="text-white">Loading...</div>;
  return (
    <div className="min-h-screen bg-pirateBlack text-white">
      <Navbar />
      <main className="py-10 px-4 max-w-2xl mx-auto">
        <h2 className="font-pirate text-3xl text-cyanGlow mb-4">{course.title}</h2>
        <p className="mb-2 text-purpleGlow">{course.description}</p>
        {/* Render lessons and quizzes here */}
      </main>
    </div>
  );
}
