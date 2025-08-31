import dbConnect from '@/lib/dbConnect';
import User from '@/models/User';
import Story from '@/models/Story';
import Course from '@/models/Course';
import bcrypt from 'bcrypt';

export async function POST() {
  await dbConnect();
  // Seed Users
  const password = await bcrypt.hash('password123', 10);
  const users = await User.insertMany([
    { name: 'Alice', email: 'alice@pirate.com', password, role: 'admin' },
    { name: 'Bob', email: 'bob@islander.com', password, role: 'contributor' },
  ]);
  // Seed Stories
  const stories = await Story.insertMany([
    { title: 'The Lost Island', description: 'A tale of a hidden island.', language: 'Pirate', region: 'Caribbean', type: 'folk tale', authenticityStatus: 'verified', uploader: users[0]._id },
    { title: 'Song of the Sea', description: 'Ancient sea shanty.', language: 'Pirate', region: 'Atlantic', type: 'song', authenticityStatus: 'pending', uploader: users[1]._id },
    { title: 'Golden Rule', description: 'A proverb about treasure.', language: 'Pirate', region: 'Pacific', type: 'proverb', authenticityStatus: 'verified', uploader: users[1]._id },
  ]);
  // Seed Course
  const course = await Course.create({
    title: 'Pirate Speak 101',
    description: 'Learn the basics of Pirate language.',
    levels: 1,
    lessons: [
      {
        title: 'Greetings',
        content: 'How to greet like a pirate.',
        quiz: [
          { question: 'What is "Ahoy"?', options: ['Hello', 'Goodbye'], answer: 'Hello' },
        ],
      },
    ],
  });
  return Response.json({ users, stories, course });
}
