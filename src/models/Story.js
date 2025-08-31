import mongoose from 'mongoose';

const StorySchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  language: String,
  region: String,
  type: {
    type: String,
    enum: ['folk tale', 'song', 'holy book', 'proverb', 'document'],
    required: true,
  },
  fileUrl: String,
  audioUrl: String,
  authenticityStatus: {
    type: String,
    enum: ['pending', 'verified', 'rejected'],
    default: 'pending',
  },
  uploader: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Story || mongoose.model('Story', StorySchema);
