import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function AddDonor() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const newDonor = { name, email, phone, address };
    
    axios.post('http://localhost:5000/api/donors', newDonor)
      .then(() => {
        alert('Donor added successfully!');
        navigate('/donors');
      })
      .catch(error => {
        alert('Error adding donor');
        console.error(error);
      });
  };

  return (
    <div>
      <h2 className="page-title">Add New Donor</h2>
      <p className="page-description">Enter the details of the new donor below.</p>
      
      <div className="card form-container">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input type="text" className="form-control" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Physical Address</label>
            <input type="text" className="form-control" value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <div style={{ marginTop: '2rem' }}>
            <button type="submit" className="btn btn-primary">Save Donor</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddDonor;
