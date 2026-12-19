import mongoose from 'mongoose';

const assetSchema = new mongoose.Schema({
  projectId: { type: String, index: true },
  pillar: { type: String, enum: ['arch', 'graphics', 'logo', 'tutorials', 'videos'], index: true },
  subFolder: { type: String, default: 'general' },
  version: { type: String, default: 'v1' },
  title: { type: String, required: true },
  tags: [String],
  notes: String,
  sizeBytes: { type: Number, default: 0 },
  sha256: { type: String, index: true },
  storageETag: String,
  objectKey: String,
  isPublic: { type: Boolean, default: false, index: true },
  deletedAt: { type: Date, default: null, index: true }
}, { timestamps: true });

assetSchema.index({ projectId: 1, isPublic: 1, deletedAt: 1, sha256: 1 });
export const Asset = mongoose.models.Asset || mongoose.model('Asset', assetSchema);
