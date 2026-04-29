import { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, DollarSign, Activity } from 'lucide-react';

export default function Dashboard() {
  const [stats, setStats] = useState({ donors: 0, donations: 0, totalAmount: 0 });
  const [recentDonations, setRecentDonations] = useState([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [donorsRes, donationsRes] = await Promise.all([
          axios.get('http://localhost:5000/api/donors'),
          axios.get('http://localhost:5000/api/donations')
        ]);
        
        const totalAmount = donationsRes.data.reduce((sum, d) => sum + d.amount, 0);
        
        setStats({
          donors: donorsRes.data.length,
          donations: donationsRes.data.length,
          totalAmount
        });
        
        setRecentDonations(donationsRes.data.slice(0, 5));
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
      }
    };
    
    fetchStats();
  }, []);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2>Dashboard Overview</h2>
          <p>Welcome back! Here's what's happening today.</p>
        </div>
      </div>
      
      <div className="dashboard-grid">
        <div className="glass-card stat-card">
          <div className="stat-icon primary">
            <Users size={24} />
          </div>
          <div className="stat-details">
            <h3>Total Donors</h3>
            <p>{stats.donors}</p>
          </div>
        </div>
        
        <div className="glass-card stat-card">
          <div className="stat-icon secondary">
            <Activity size={24} />
          </div>
          <div className="stat-details">
            <h3>Total Donations</h3>
            <p>{stats.donations}</p>
          </div>
        </div>
        
        <div className="glass-card stat-card">
          <div className="stat-icon success">
            <DollarSign size={24} />
          </div>
          <div className="stat-details">
            <h3>Total Funds Raised</h3>
            <p>${stats.totalAmount.toLocaleString()}</p>
          </div>
        </div>
      </div>
      
      <div className="glass-card">
        <h3>Recent Donations</h3>
        {recentDonations.length > 0 ? (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Donor</th>
                  <th>Amount</th>
                  <th>Purpose</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {recentDonations.map(donation => (
                  <tr key={donation._id}>
                    <td>{donation.donor ? donation.donor.name : 'Unknown'}</td>
                    <td style={{ fontWeight: 600, color: 'var(--success)' }}>${donation.amount}</td>
                    <td>{donation.purpose}</td>
                    <td>{new Date(donation.date).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p style={{ marginTop: '1rem', color: 'var(--text-secondary)' }}>No donations yet.</p>
        )}
      </div>
    </div>
  );
}
