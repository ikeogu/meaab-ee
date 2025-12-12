// import React, { useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { TextField, Button, Container, Typography, Box, Link as MuiLink } from '@mui/material';

// const Register = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     email: '',
//     password: '',
//     confirmPassword: ''
//   });
//   const [error, setError] = useState('');
//   const { register } = useAuth();
//   const navigate = useNavigate();

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
    
//     if (formData.password !== formData.confirmPassword) {
//       return setError("Passwords don't match");
//     }

//     const result = await register(formData);
//     if (result.success) {
//       navigate('/dashboard');
//     } else {
//       setError(result.message || 'Failed to register');
//     }
//   };

//   return (
//     <Container component="main" maxWidth="xs">
//       <Box
//         sx={{
//           marginTop: 8,
//           display: 'flex',
//           flexDirection: 'column',
//           alignItems: 'center',
//         }}
//       >
//         <Typography component="h1" variant="h5">
//           Sign up
//         </Typography>
//         {error && (
//           <Typography color="error" sx={{ mt: 2 }}>
//             {error}
//           </Typography>
//         )}
//         <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1 }}>
//           <TextField
//             margin="normal"
//             required
//             fullWidth
//             id="name"
//             label="Full Name"
//             name="name"
//             autoComplete="name"
//             autoFocus
//             value={formData.name}
//             onChange={handleChange}
//           />
//           <TextField
//             margin="normal"
//             required
//             fullWidth
//             id="email"
//             label="Email Address"
//             name="email"
//             autoComplete="email"
//             value={formData.email}
//             onChange={handleChange}
//           />
//           <TextField
//             margin="normal"
//             required
//             fullWidth
//             name="password"
//             label="Password"
//             type="password"
//             id="password"
//             value={formData.password}
//             onChange={handleChange}
//           />
//           <TextField
//             margin="normal"
//             required
//             fullWidth
//             name="confirmPassword"
//             label="Confirm Password"
//             type="password"
//             id="confirmPassword"
//             value={formData.confirmPassword}
//             onChange={handleChange}
//           />
//           <Button
//             type="submit"
//             fullWidth
//             variant="contained"
//             sx={{ mt: 3, mb: 2 }}
//           >
//             Sign Up
//           </Button>
//           <Box sx={{ textAlign: 'center' }}>
//             <MuiLink component={Link} to="/login" variant="body2">
//               Already have an account? Sign in
//             </MuiLink>
//           </Box>
//         </Box>
//       </Box>
//     </Container>
//   );
// };

// export default Register;



import React, { useState } from 'react';
import '../Styles/Register.css';

export default function CompanySignup() {
  const [formData, setFormData] = useState({
    companyName: '',
    email: '',
    password: '',
    receiveUpdates: true
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleGoogleSignup = () => {
    console.log('Google signup clicked');
  };

  return (
    <div className="signup-container">
      <div className="signup-content">
        <div className="form-section">
          <h1 className="title">Create Company Account</h1>
          <p className="subtitle">Generate your account to upload product</p>

          <div className="form-wrapper">
            <div className="input-group">
              <input
                type="text"
                name="companyName"
                placeholder="Company's name"
                value={formData.companyName}
                onChange={handleChange}
                className="input-field"
              />
            </div>

            <div className="input-group">
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="input-field"
              />
            </div>

            <div className="input-group">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="input-field"
              />
            </div>

            <div className="checkbox-group">
              <input
                type="checkbox"
                id="updates"
                name="receiveUpdates"
                checked={formData.receiveUpdates}
                onChange={handleChange}
                className="checkbox"
              />
              <label htmlFor="updates" className="checkbox-label">
                I Want to receive updates about this website
              </label>
            </div>

            <button onClick={handleSubmit} className="btn-primary">
              Create An Account
            </button>
          </div>

          <div className="divider">
            <span className="divider-line"></span>
            <span className="divider-text">OR</span>
            <span className="divider-line"></span>
          </div>

          <button onClick={handleGoogleSignup} className="btn-google">
            <svg className="google-icon" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Sign up with Google
          </button>

          <div className="footer-text">
            By signing up, you agree to our{' '}
            <a href="#" className="link">privacy policy</a> and{' '}
            <a href="#" className="link">terms of service</a>.<br />
            Already have an account? <a href="#" className="link">Log in</a>
          </div>
        </div>

        <div className="image-section">
          <img 
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=800&fit=crop" 
            alt="Product display" 
            className="hero-image"
          />
        </div>
      </div>
    </div>
  );
}