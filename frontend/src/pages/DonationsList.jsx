import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function DonationsList() {
  const [donations, setDonations] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/donations')
      .then(response => {
        setDonations(response.data);
      })
      .catch(error => {
        console.error('Error fetching donations', error);
      });
  }, []);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 className="page-title">Donations Record</h2>
          <p className="page-description" style={{ marginBottom: 0 }}>View the history of all donations.</p>
        </div>
        <Link to="/add-donation" className="btn btn-primary">+ Record Donation</Link>
      </div>

      <div className="card" style={{ padding: '0' }}>
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Donor Name</th>
                <th>Amount</th>
                <th>Purpose</th>
                <th>Payment Method</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {donations.map((donation, index) => (
                <tr key={index}>
                  <td style={{ fontWeight: 500 }}>{donation.donor ? donation.donor.name : 'Unknown'}</td>
                  <td style={{ color: '#059669', fontWeight: 600 }}>${donation.amount.toFixed(2)}</td>
                  <td>{donation.purpose}</td>
                  <td>
                    <span style={{ backgroundColor: '#f3f4f6', padding: '0.25rem 0.75rem', borderRadius: '9999px', fontSize: '0.75rem', fontWeight: 500 }}>
                      {donation.paymentMethod}
                    </span>
                  </td>
                  <td>{new Date(donation.date).toLocaleDateString()}</td>
                </tr>
              ))}
              {donations.length === 0 && (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
                    No donations found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default DonationsList;
