import dbConnect from '@/lib/dbConnect';
import Vault from '@/models/Vault';
import { getServerSession } from 'next-auth';
import { authOptions } from '../auth/route';

export async function GET(req) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const vaults = await Vault.find({ $or: [
    { owner: session.user.id },
    { members: session.user.id },
  ] }).populate('stories');
  return Response.json(vaults);
}

export async function POST(req) {
  await dbConnect();
  const session = await getServerSession(authOptions);
  if (!session) return Response.json({ error: 'Unauthorized' }, { status: 401 });
  const data = await req.json();
  const vault = await Vault.create({ ...data, owner: session.user.id });
  return Response.json(vault);
}
