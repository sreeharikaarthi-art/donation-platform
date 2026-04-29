import { useState, useEffect } from 'react';
import axios from 'axios';
import { DollarSign, Plus } from 'lucide-react';

export default function Donations() {
  const [donations, setDonations] = useState([]);
  const [donors, setDonors] = useState([]);
  const [showForm, setShowForm] = useState(false);
  
  const [formData, setFormData] = useState({ 
    donor: '', 
    amount: '', 
    purpose: '', 
    paymentMethod: 'Credit Card' 
  });

  useEffect(() => {
    fetchDonations();
    fetchDonors();
  }, []);

  const fetchDonations = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/donations');
      setDonations(res.data);
    } catch (error) {
      console.error('Error fetching donations:', error);
    }
  };

  const fetchDonors = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/donors');
      setDonors(res.data);
      if (res.data.length > 0) {
        setFormData(prev => ({ ...prev, donor: res.data[0]._id }));
      }
    } catch (error) {
      console.error('Error fetching donors:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/donations', formData);
      setFormData({ 
        donor: donors.length > 0 ? donors[0]._id : '', 
        amount: '', 
        purpose: '', 
        paymentMethod: 'Credit Card' 
      });
      setShowForm(false);
      fetchDonations();
    } catch (error) {
      console.error('Error adding donation:', error);
      alert('Error adding donation');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2>Donation Tracking</h2>
          <p>Record and monitor incoming funds.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
          <Plus size={18} />
          {showForm ? 'Cancel' : 'Record Donation'}
        </button>
      </div>
      
      {showForm && (
        <div className="glass-card animate-fade-in" style={{ marginBottom: '2rem' }}>
          <h3 style={{ marginBottom: '1.5rem' }}>Record New Donation</h3>
          
          {donors.length === 0 ? (
            <p style={{ color: 'var(--danger)' }}>Please add a donor first before recording a donation.</p>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Donor</label>
                <select 
                  className="form-control" 
                  required 
                  value={formData.donor}
                  onChange={e => setFormData({...formData, donor: e.target.value})}
                >
                  {donors.map(donor => (
                    <option key={donor._id} value={donor._id}>{donor.name}</option>
                  ))}
                </select>
              </div>
              
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Amount ($)</label>
                <input 
                  type="number" 
                  min="1"
                  step="0.01"
                  className="form-control" 
                  required 
                  value={formData.amount}
                  onChange={e => setFormData({...formData, amount: e.target.value})}
                  placeholder="0.00"
                />
              </div>
              
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Purpose / Campaign</label>
                <input 
                  type="text" 
                  className="form-control" 
                  required 
                  value={formData.purpose}
                  onChange={e => setFormData({...formData, purpose: e.target.value})}
                  placeholder="e.g. Annual Fund, Disaster Relief"
                />
              </div>
              
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label className="form-label">Payment Method</label>
                <select 
                  className="form-control" 
                  required 
                  value={formData.paymentMethod}
                  onChange={e => setFormData({...formData, paymentMethod: e.target.value})}
                >
                  <option value="Credit Card">Credit Card</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Cash">Cash</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              
              <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'flex-end', marginTop: '0.5rem' }}>
                <button type="submit" className="btn btn-primary">Save Donation</button>
              </div>
            </form>
          )}
        </div>
      )}
      
      <div className="glass-card">
        <h3>Donation History</h3>
        
        {donations.length > 0 ? (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Donor</th>
                  <th>Amount</th>
                  <th>Purpose</th>
                  <th>Method</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {donations.map(donation => (
                  <tr key={donation._id}>
                    <td style={{ fontWeight: 500 }}>{donation.donor ? donation.donor.name : 'Unknown'}</td>
                    <td style={{ fontWeight: 600, color: 'var(--success)' }}>${donation.amount}</td>
                    <td>{donation.purpose}</td>
                    <td>
                      <span className="badge badge-success">
                        {donation.paymentMethod}
                      </span>
                    </td>
                    <td>{new Date(donation.date).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ color: 'var(--text-secondary)' }}>No donations recorded yet.</p>
        )}
      </div>
    </div>
  );
}
