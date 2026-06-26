
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Grid,
  Link,
  CircularProgress,
  Alert,
} from '@mui/material';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../../firebase';
import Swal from 'sweetalert2'; // ← Add this import
import './LoginPage.css';

const LoginPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;

      // Get first name from displayName (set during registration)
      const firstName = user.displayName?.split(' ')[0] || 'User';

      // Show beautiful welcome toast
      Swal.fire({
        icon: 'success',
        title: `Welcome back, ${firstName}! 👋`,
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 4000,
        timerProgressBar: true,
        background: '#fff',
        color: '#333',
        iconColor: '#ff5000',
      });

      // Redirect to home
      navigate('/');
    } catch (err) {
      switch (err.code) {
        case 'auth/user-not-found':
        case 'auth/wrong-password':
          setError('Invalid email or password');
          break;
        case 'auth/invalid-email':
          setError('Invalid email address');
          break;
        case 'auth/too-many-requests':
          setError('Too many attempts. Try again later.');
          break;
        default:
          setError('Login failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <Container maxWidth="sm">
        <Paper elevation={10} className="login-card">
          <Box p={5}>
            <Typography variant="h4" align="center" gutterBottom fontWeight="bold">
              Sign In
            </Typography>
            <Typography variant="body1" align="center" color="textSecondary" paragraph>
              Welcome back! Connect with verified suppliers
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 3 }}>
                {error}
              </Alert>
            )}

            <form onSubmit={handleSubmit}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    label="Email Address"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    variant="outlined"
                    placeholder="your@email.com"
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    label="Password"
                    name="password"
                    type="password"
                    value={formData.password}
                    onChange={handleChange}
                    variant="outlined"
                  />
                  <Link href="/forgot-password" underline="hover" sx={{ float: 'right', mt: 1, fontSize: '0.9rem' }}>
                    Forgot password?
                  </Link>
                </Grid>
              </Grid>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                sx={{
                  mt: 4,
                  py: 1.8,
                  fontSize: '1.1rem',
                  backgroundColor: '#ff5000',
                  '&:hover': { backgroundColor: '#e64500' },
                }}
              >
                {loading ? <CircularProgress size={28} color="inherit" /> : 'Sign In'}
              </Button>

              <Box textAlign="center" mt={3}>
                <Typography variant="body2">
                  Don't have an account?{' '}
                  <Link href="/register" underline="hover" sx={{ color: '#ff5000', fontWeight: 'bold' }}>
                    Join Free
                  </Link>
                </Typography>
              </Box>
            </form>
          </Box>
        </Paper>
      </Container>
    </div>
  );
};

export default LoginPage;