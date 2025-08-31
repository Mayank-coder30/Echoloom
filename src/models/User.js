import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, default: null }, // ✅ password not required for Google users
  role: {
    type: String,
    enum: ['user', 'contributor', 'elder-reviewer', 'admin'],
    default: 'user',
  },
  points: { type: Number, default: 0 },
  badges: [{ type: String }],
  image: { type: String, default: null }, // ✅ store Google profile picture if available
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.User || mongoose.model('User', UserSchema);
