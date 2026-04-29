import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AddDonation() {
  const [donors, setDonors] = useState([]);
  const [donorId, setDonorId] = useState('');
  const [amount, setAmount] = useState('');
  const [purpose, setPurpose] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Credit Card');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:5000/api/donors')
      .then(response => {
        setDonors(response.data);
        if (response.data.length > 0) {
          setDonorId(response.data[0]._id);
        }
      })
      .catch(error => console.error(error));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newDonation = { donor: donorId, amount, purpose, paymentMethod };
    
    axios.post('http://localhost:5000/api/donations', newDonation)
      .then(() => {
        alert('Donation added successfully!');
        navigate('/donations');
      })
      .catch(error => {
        alert('Error adding donation');
        console.error(error);
      });
  };

  return (
    <div>
      <h2 className="page-title">Record New Donation</h2>
      <p className="page-description">Log a new contribution to the platform.</p>
      
      {donors.length === 0 ? (
        <div className="alert alert-error">Please add a donor first before adding a donation.</div>
      ) : (
        <div className="card form-container">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Select Donor</label>
              <select className="form-control" value={donorId} onChange={(e) => setDonorId(e.target.value)} required>
                {donors.map(donor => (
                  <option key={donor._id} value={donor._id}>{donor.name}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Amount ($)</label>
              <input type="number" className="form-control" value={amount} onChange={(e) => setAmount(e.target.value)} required placeholder="0.00" />
            </div>
            <div className="form-group">
              <label>Purpose</label>
              <input type="text" className="form-control" value={purpose} onChange={(e) => setPurpose(e.target.value)} required placeholder="e.g. Annual Fund" />
            </div>
            <div className="form-group">
              <label>Payment Method</label>
              <select className="form-control" value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                <option value="Credit Card">Credit Card</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Cash">Cash</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div style={{ marginTop: '2rem' }}>
              <button type="submit" className="btn btn-primary">Save Donation</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default AddDonation;
