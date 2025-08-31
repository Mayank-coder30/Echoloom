import dbConnect from '@/lib/dbConnect';
import Course from '@/models/Course';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/route';

export async function GET() {
  await dbConnect();
  const courses = await Course.find();
  return Response.json(courses);
}

export async function POST(req) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const data = await req.json();
  const course = await Course.create(data);
  return Response.json(course);
}
