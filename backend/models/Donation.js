import mongoose from 'mongoose';

const donationSchema = new mongoose.Schema({
  donor: { type: mongoose.Schema.Types.ObjectId, ref: 'Donor', required: true },
  amount: { type: Number, required: true },
  date: { type: Date, default: Date.now },
  purpose: { type: String, required: true },
  paymentMethod: { type: String, enum: ['Credit Card', 'Bank Transfer', 'Cash', 'Other'], default: 'Other' }
});

export default mongoose.model('Donation', donationSchema);
