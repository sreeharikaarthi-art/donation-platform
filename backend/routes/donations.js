import express from 'express';
import Donation from '../models/Donation.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const donations = await Donation.find().populate('donor').sort({ date: -1 });
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.post('/', async (req, res) => {
  const donation = new Donation({
    donor: req.body.donor,
    amount: req.body.amount,
    purpose: req.body.purpose,
    paymentMethod: req.body.paymentMethod
  });

  try {
    const newDonation = await donation.save();
    res.status(201).json(newDonation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

router.get('/donor/:donorId', async (req, res) => {
  try {
    const donations = await Donation.find({ donor: req.params.donorId }).sort({ date: -1 });
    res.json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
