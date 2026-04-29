import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function DonorsList() {
  const [donors, setDonors] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/donors')
      .then(response => {
        setDonors(response.data);
      })
      .catch(error => {
        console.error('Error fetching donors', error);
      });
  }, []);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <div>
          <h2 className="page-title">Registered Donors</h2>
          <p className="page-description" style={{ marginBottom: 0 }}>View all donors in your database.</p>
        </div>
        <Link to="/add-donor" className="btn btn-primary">+ Add New Donor</Link>
      </div>

      <div className="card" style={{ padding: '0' }}>
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
              </tr>
            </thead>
            <tbody>
              {donors.map((donor, index) => (
                <tr key={index}>
                  <td style={{ fontWeight: 500 }}>{donor.name}</td>
                  <td>{donor.email}</td>
                  <td>{donor.phone || '-'}</td>
                  <td>{donor.address || '-'}</td>
                </tr>
              ))}
              {donors.length === 0 && (
                <tr>
                  <td colSpan="4" style={{ textAlign: 'center', padding: '2rem', color: '#6b7280' }}>
                    No donors found. Click "Add New Donor" to get started.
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

export default DonorsList;
