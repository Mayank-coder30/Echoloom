import mongoose from 'mongoose';

const GamificationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  points: { type: Number, default: 0 },
  badges: [{ type: String }],
  unlockedIslands: [{ type: String }],
  leaderboardRank: Number,
});

export default mongoose.models.Gamification || mongoose.model('Gamification', GamificationSchema);
