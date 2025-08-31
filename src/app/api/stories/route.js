import dbConnect from '@/lib/dbConnect';
import Story from '@/models/Story';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/route';

export async function GET(req) {
  await dbConnect();
  const url = new URL(req.url);
  const filters = {};
  if (url.searchParams.get('region')) filters.region = url.searchParams.get('region');
  if (url.searchParams.get('language')) filters.language = url.searchParams.get('language');
  if (url.searchParams.get('type')) filters.type = url.searchParams.get('type');
  const stories = await Story.find(filters).populate('uploader', 'name');
  return Response.json(stories);
}

export async function POST(req) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const data = await req.json();
  const story = await Story.create({ ...data, uploader: session.user.id });
  return Response.json(story);
}
