import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div>
      <div style={{ textAlign: 'center', marginBottom: '3rem', paddingTop: '2rem' }}>
        <h1 className="page-title">Welcome to Donation Management</h1>
        <p className="page-description" style={{ maxWidth: '600px', margin: '0 auto' }}>
          A simple and effective platform to manage your donors and track all incoming donations.
        </p>
      </div>
      
      <div className="grid">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <h3 style={{ marginTop: 0, color: '#2563eb' }}>Manage Donors</h3>
          <p style={{ color: '#4b5563', flex: 1 }}>Add new donors to the database and view their details and contribution history.</p>
          <Link to="/donors" className="btn btn-outline" style={{ marginTop: '1rem', alignSelf: 'flex-start' }}>View Donors</Link>
        </div>
        
        <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <h3 style={{ marginTop: 0, color: '#2563eb' }}>Track Donations</h3>
          <p style={{ color: '#4b5563', flex: 1 }}>Record all incoming donations, categorize them by purpose, and keep track of funds.</p>
          <Link to="/donations" className="btn btn-outline" style={{ marginTop: '1rem', alignSelf: 'flex-start' }}>View Donations</Link>
        </div>
        
        <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
          <h3 style={{ marginTop: 0, color: '#2563eb' }}>Quick Action</h3>
          <p style={{ color: '#4b5563', flex: 1 }}>Ready to record a new contribution? You can quickly log a new donation here.</p>
          <Link to="/add-donation" className="btn btn-primary" style={{ marginTop: '1rem', alignSelf: 'flex-start' }}>+ Add Donation</Link>
        </div>
      </div>
    </div>
  );
}

export default Home;
