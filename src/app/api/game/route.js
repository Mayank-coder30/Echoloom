import dbConnect from '@/lib/dbConnect';
import Gamification from '@/models/Gamification';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/route';

export async function POST(req) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const { points, badge, unlockedIsland } = await req.json();
  let gamification = await Gamification.findOne({ user: session.user.id });
  if (!gamification) {
    gamification = await Gamification.create({ user: session.user.id });
  }
  if (points) gamification.points += points;
  if (badge) gamification.badges.push(badge);
  if (unlockedIsland) gamification.unlockedIslands.push(unlockedIsland);
  await gamification.save();
  return Response.json(gamification);
}

export async function GET(req) {
  await dbConnect();
  const url = new URL(req.url);
  const userId = url.searchParams.get('user');
  let gamification;
  if (userId) {
    gamification = await Gamification.findOne({ user: userId });
  } else {
    gamification = await Gamification.find().sort({ points: -1 }).limit(10);
  }
  return Response.json(gamification);
}
