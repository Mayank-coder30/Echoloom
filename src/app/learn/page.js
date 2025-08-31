
"use client";
import Navbar from '@/components/ui/Navbar';
import CourseCard from '@/components/courses/CourseCard';
import { useEffect, useState } from 'react';

export default function LearnPage() {
  const [courses, setCourses] = useState([]);
  useEffect(() => {
    fetch('/api/courses').then(res => res.json()).then(setCourses);
  }, []);
  return (
    <div className="min-h-screen bg-pirateBlack text-white">
      <Navbar />
      <main className="py-10 px-4">
        <h2 className="font-pirate text-3xl text-cyanGlow mb-6">Learning Hub</h2>
        <div className="flex flex-wrap gap-4">
          {courses.map(course => <CourseCard key={course._id} course={course} progress={0} />)}
        </div>
      </main>
    </div>
  );
}
