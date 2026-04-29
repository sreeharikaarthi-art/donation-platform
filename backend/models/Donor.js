import mongoose from 'mongoose';

const donorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String },
  address: { type: String },
  joinDate: { type: Date, default: Date.now }
});

export default mongoose.model('Donor', donorSchema);
