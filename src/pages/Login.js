// import React, { useState } from 'react';
// import { useNavigate, Link } from 'react-router-dom';
// import { useAuth } from '../contexts/AuthContext';
// import { TextField, Button, Container, Typography, Box, Link as MuiLink } from '@mui/material';

// const Login = () => {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [error, setError] = useState('');
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError('');
    
//     const result = await login(email, password);
//     if (result.success) {
//       navigate('/dashboard');
//     } else {
//       setError(result.message || 'Failed to log in');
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
//           Sign in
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
//             id="email"
//             label="Email Address"
//             name="email"
//             autoComplete="email"
//             autoFocus
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//           <TextField
//             margin="normal"
//             required
//             fullWidth
//             name="password"
//             label="Password"
//             type="password"
//             id="password"
//             autoComplete="current-password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />
//           <Button
//             type="submit"
//             fullWidth
//             variant="contained"
//             sx={{ mt: 3, mb: 2 }}
//           >
//             Sign In
//           </Button>
//           <Box sx={{ textAlign: 'center' }}>
//             <MuiLink component={Link} to="/register" variant="body2">
//               {"Don't have an account? Sign Up"}
//             </MuiLink>
//           </Box>
//         </Box>
//       </Box>
//     </Container>
//   );
// };

import React from "react";
import "../Styles/Login.css";
import loginImg from "../Images/loginImg.jpg"; 



const Login = () => {
  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Sign In</h2>
        <p>Generate your account to upload product</p>

        <form>
          <input type="email" placeholder="Email" className="first" required />
          <input type="password" placeholder="Password" className="first" required />

          <div className="options">
            <label>
              <input type="checkbox" /> Remember Me
            </label>
            <a href="#" className="forgot-password">Forgot Password ?</a>
          </div>

          <button type="submit" className="btn-primary">Create An Account</button>

          <div className="divider">
            <span>OR</span>
          </div>

          <button type="button" className="google">
            Sign up with Google
          </button>
        </form>

        <p className="terms">
          By signing up, you agree to our{" "}
          <a href="#">privacy policy</a> and{" "}
          <a href="#">terms of service</a>.
          <br />
          Already have an account? <a href="#">Log in</a>
        </p>
      </div>

     <div className="login-image">
        <img src={loginImg} alt="Sign in visual" />
      </div>
    </div>
  );
};
export default Login;
