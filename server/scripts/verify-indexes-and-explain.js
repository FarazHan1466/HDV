import mongoose from 'mongoose';
import { Asset } from '../models/Vault.js';

const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/hdv_vault';
await mongoose.connect(uri);
await Asset.syncIndexes();
const indexes = await Asset.collection.indexes();
console.log('Indexes:', indexes.map((i) => i.name));
const explain = await Asset.find({ isPublic: true, deletedAt: null }).explain('executionStats');
console.log('Winning plan:', JSON.stringify(explain.queryPlanner?.winningPlan, null, 2));
await mongoose.disconnect();
