import React from 'react';

function About() {
  return (
    <div>
      <h2 className="page-title">About This Project</h2>
      <p className="page-description">Details about the Donation Management System.</p>
      
      <div className="card">
        <h3 style={{ marginTop: 0, color: '#111827' }}>Project Objectives</h3>
        <ul style={{ color: '#4b5563', paddingLeft: '1.5rem', marginBottom: '2rem' }}>
          <li style={{ marginBottom: '0.5rem' }}>To build a functional full stack application using React and Node.js.</li>
          <li style={{ marginBottom: '0.5rem' }}>To understand how to connect a frontend application to a MongoDB database.</li>
          <li style={{ marginBottom: '0.5rem' }}>To implement robust CRUD (Create, Read, Update, Delete) operations.</li>
        </ul>

        <h3 style={{ color: '#111827' }}>Technology Stack</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginTop: '1rem' }}>
          <div style={{ padding: '1rem', backgroundColor: '#f9fafb', borderRadius: '0.375rem', border: '1px solid #e5e7eb' }}>
            <strong>Frontend:</strong>
            <p style={{ margin: '0.5rem 0 0', color: '#4b5563' }}>React.js, HTML5, CSS3</p>
          </div>
          <div style={{ padding: '1rem', backgroundColor: '#f9fafb', borderRadius: '0.375rem', border: '1px solid #e5e7eb' }}>
            <strong>Backend:</strong>
            <p style={{ margin: '0.5rem 0 0', color: '#4b5563' }}>Node.js, Express.js</p>
          </div>
          <div style={{ padding: '1rem', backgroundColor: '#f9fafb', borderRadius: '0.375rem', border: '1px solid #e5e7eb' }}>
            <strong>Database:</strong>
            <p style={{ margin: '0.5rem 0 0', color: '#4b5563' }}>MongoDB (Mongoose)</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
