// import React from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { Container, Typography, Button, Box } from '@mui/material';

// const Dashboard = () => {
//   const { user, logout } = useAuth();
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     logout();
//     navigate('/login');
//   };

//   return (
//     <Container component="main" maxWidth="md">
//       <Box
//         sx={{
//           marginTop: 8,
//           display: 'flex',
//           flexDirection: 'column',
//           alignItems: 'center',
//         }}
//       >
//         <Typography component="h1" variant="h4" gutterBottom>
//           Welcome, {user?.name || 'User'}!
//         </Typography>
//         <Typography variant="body1" paragraph>
//           This is your product authentication dashboard. You are now logged in.
//         </Typography>
//         <Button
//           variant="contained"
//           color="primary"
//           onClick={handleLogout}
//           sx={{ mt: 3, mb: 2 }}
//         >
//           Logout
//         </Button>
//       </Box>
//     </Container>
//   );
// };

// export default Dashboard;



import React, { useState } from 'react';
import '../Styles/Dashboard.css';

export default function CompanySetup() {
  const [formData, setFormData] = useState({
    companyName: 'Acme Beauty Ltd.',
    companyWebsite: 'https://acmebeauty.example',
    primaryEmail: 'founder@acmebeauty.com',
    teamSize: '2 - 10',
    description: 'Clean skincare brand focused on hydration and barrier support.',
    agreeTerms1: false,
    agreeTerms2: false
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleBackToLogin = () => {
    console.log('Back to login');
  };

  const handleSkip = () => {
    console.log('Skip clicked');
  };

  const handleOnboard = () => {
    console.log('Onboard clicked', formData);
  };

  const steps = [
    {
      icon: '📊',
      title: 'Company profile',
      description: 'Basic details, legal name, and primary contact'
    },
    {
      icon: '📊',
      title: 'Compliance',
      description: 'Regulatory docs and responsible person.'
    },
    {
      icon: '📊',
      title: 'Market regions',
      description: 'Where you sell and currency preferences.'
    },
    {
      icon: '📊',
      title: 'First product',
      description: 'Upload HydraCream Moisturizer or add a new SKU.'
    }
  ];

  return (
    <div className="setup-container">
      <div className="setup-content">
        <div className="header-section">
          <h1 className="welcome-title">WELCOME</h1>
          <h2 className="setup-subtitle">Let's set up your company</h2>
          <p className="setup-description">
            Complete a few steps to start uploading products and tracking approvals.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-icon">{step.icon}</div>
              <div className="step-content">
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="form-section">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Company name</label>
              <input
                type="text"
                name="companyName"
                value={formData.companyName}
                onChange={handleChange}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Company website</label>
              <input
                type="text"
                name="companyWebsite"
                value={formData.companyWebsite}
                onChange={handleChange}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Primary contact email</label>
              <input
                type="email"
                name="primaryEmail"
                value={formData.primaryEmail}
                onChange={handleChange}
                className="form-input"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Team size</label>
              <input
                type="text"
                name="teamSize"
                value={formData.teamSize}
                onChange={handleChange}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-group full-width">
            <label className="form-label">Short company description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="form-textarea"
              rows="4"
            />
          </div>

          <p className="edit-note">You can edit these details later in Settings.</p>
        </div>

        <div className="terms-section">
          <button 
            onClick={() => setFormData(prev => ({ ...prev, agreeTerms1: !prev.agreeTerms1 }))}
            className={`terms-button ${formData.agreeTerms1 ? 'active' : ''}`}
          >
            <span className="terms-indicator"></span>
            Agree to Terms of Service
          </button>
          <button 
            onClick={() => setFormData(prev => ({ ...prev, agreeTerms2: !prev.agreeTerms2 }))}
            className={`terms-button ${formData.agreeTerms2 ? 'active' : ''}`}
          >
            <span className="terms-indicator"></span>
            Agree to Terms of Service
          </button>
        </div>

        <div className="action-buttons">
          <button onClick={handleBackToLogin} className="btn-secondary">
            <span className="btn-icon">←</span>
            Back to Login
          </button>
          <div className="right-buttons">
            <button onClick={handleSkip} className="btn-secondary">
              <span className="btn-icon">←</span>
              Skip
            </button>
            <button onClick={handleOnboard} className="btn-primary-action">
              <span className="btn-icon">←</span>
              Onboard
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}