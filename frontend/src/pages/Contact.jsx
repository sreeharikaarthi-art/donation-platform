import React, { useState } from 'react';
import axios from 'axios';

function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/contacts', formData);
      setSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      alert('Error sending message');
    }
  };

  return (
    <div>
      <h2 className="page-title">Contact Us</h2>
      <p className="page-description">If you have any questions, please send us a message.</p>
      
      <div className="card form-container">
        {success && <div className="alert alert-success">Your message has been sent successfully! We will get back to you soon.</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name</label>
            <input 
              type="text" 
              className="form-control"
              required 
              value={formData.name} 
              onChange={(e) => setFormData({...formData, name: e.target.value})} 
            />
          </div>
          
          <div className="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              className="form-control"
              required 
              value={formData.email} 
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
            />
          </div>
          
          <div className="form-group">
            <label>Message</label>
            <textarea 
              rows="5" 
              className="form-control"
              required 
              value={formData.message} 
              onChange={(e) => setFormData({...formData, message: e.target.value})} 
            ></textarea>
          </div>
          
          <div style={{ marginTop: '2rem' }}>
            <button type="submit" className="btn btn-primary">Send Message</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Contact;
