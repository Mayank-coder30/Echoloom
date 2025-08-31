import mongoose from 'mongoose';

const VaultSchema = new mongoose.Schema({
  name: { type: String, required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  stories: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Story' }],
  invites: [{ email: String, invitedAt: Date }],
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Vault || mongoose.model('Vault', VaultSchema);
