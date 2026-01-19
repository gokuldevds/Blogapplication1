import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Container, Box, TextField, Button, Typography, CssBaseline } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import axiosInstance from '../axiosinteceptor';

const theme = createTheme({
  typography: { fontFamily: 'Inter, sans-serif' },
  components: {
    MuiTextField: { styleOverrides: { root: { marginBottom: '16px' } } },
    MuiButton: { styleOverrides: { root: { marginTop: '8px' } } },
  },
});

const Register = () => {
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (form.password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await axiosInstance.post('/user/register', {
        username: form.username,
        email: form.email,
        password: form.password
      });

      alert(response.data.message);
      navigate('/login');
    } catch (error) {
      console.error('Registration error:', error);
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="sm" sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginTop: '50px', border: '2px solid black', borderRadius: '10px' }}>
        <Box sx={{
          width: 620, padding: '60px', border: '2px solid black', borderRadius: '5px',
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          backgroundColor: '#ffffffff', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)'
        }}>
          <Typography variant="h5" sx={{ marginBottom: 2 }}>Sign Up</Typography>
          <form style={{ width: '100%' }} onSubmit={handleRegister}>
            <TextField
              fullWidth
              label="Username"
              name="username"
              value={form.username}
              onChange={handleChange}
              required
            />
            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
            />
            <TextField
              fullWidth
              label="Password"
              name="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <TextField
              fullWidth
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <Button type="submit" fullWidth variant="contained" color="primary">
              Register
            </Button>
          </form>
          <Typography sx={{ marginTop: 2 }}>
            Already have an account? <Link to="/login" style={{ color: '#1976d2', textDecoration: 'none' }}>Login</Link>
          </Typography>
        </Box>
      </Container>
    </ThemeProvider>
  );
};

export default Register;
