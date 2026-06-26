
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
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../../firebase'; // تأكد من أن المسار صحيح
import Swal from 'sweetalert2'; // لعرض رسالة نجاح جميلة (اختياري)
import './RegisterPage.css';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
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

    // التحقق من تطابق كلمة المرور
    if (formData.password !== formData.confirmPassword) {
      setError("كلمتا المرور غير متطابقتين");
      return;
    }

    if (formData.password.length < 6) {
      setError("كلمة المرور يجب أن تكون 6 أحرف على الأقل");
      return;
    }

    if (!formData.firstName.trim()) {
      setError("الاسم الأول مطلوب");
      return;
    }

    setLoading(true);

    try {
      // 1. إنشاء حساب المستخدم
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        formData.password
      );

      const user = userCredential.user;

      // 2. حفظ الاسم في Firebase Auth (displayName)
      await updateProfile(user, {
        displayName: `${formData.firstName} ${formData.lastName || ''}`.trim(),
      });

      // 3. حفظ البيانات في Firestore (collection: users)
      await setDoc(doc(db, "users", user.uid), {
        firstName: formData.firstName,
        lastName: formData.lastName || '',
        email: formData.email,
        phone: formData.phone || null,
        createdAt: new Date(),
      });

      // 4. رسالة نجاح جميلة (اختياري)
      Swal.fire({
        icon: 'success',
        title: 'تم التسجيل بنجاح!',
        text: `مرحباً بك، ${formData.firstName}!`,
        timer: 3000,
        showConfirmButton: false,
      });

      // 5. الانتقال إلى الصفحة الرئيسية
      navigate('/');
    } catch (err) {
      console.error("خطأ في التسجيل:", err);

      switch (err.code) {
        case 'auth/email-already-in-use':
          setError('البريد الإلكتروني مستخدم بالفعل');
          break;
        case 'auth/invalid-email':
          setError('البريد الإلكتروني غير صالح');
          break;
        case 'auth/weak-password':
          setError('كلمة المرور ضعيفة جداً');
          break;
        default:
          setError('حدث خطأ أثناء التسجيل. حاول مرة أخرى.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">
      <Container maxWidth="sm">
        <Paper elevation={10} className="register-card">
          <Box p={4}>
            <Typography variant="h4" align="center" gutterBottom fontWeight="bold">
              Join Free
            </Typography>
            <Typography variant="body1" align="center" color="textSecondary" paragraph>
              Create your account and start sourcing from verified suppliers
            </Typography>

            {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

            <form onSubmit={handleSubmit}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    required
                    fullWidth
                    label="First Name"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    variant="outlined"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Last Name"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    variant="outlined"
                  />
                </Grid>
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
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Mobile Phone (Optional)"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    variant="outlined"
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
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    label="Confirm Password"
                    name="confirmPassword"
                    type="password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    variant="outlined"
                  />
                </Grid>
              </Grid>

              <Button
                type="submit"
                fullWidth
                variant="contained"
                className="submit-btn"
                disabled={loading}
                sx={{
                  mt: 4,
                  py: 1.5,
                  fontSize: '1.1rem',
                  backgroundColor: '#ff5000',
                  '&:hover': { backgroundColor: '#e64500' },
                }}
              >
                {loading ? <CircularProgress size={24} color="inherit" /> : 'Create Account'}
              </Button>

              <Typography align="center" sx={{ mt: 3 }}>
                Already have an account?{' '}
                <Link href="/login" underline="hover" color="#ff5000">
                  Sign In
                </Link>
              </Typography>
            </form>
          </Box>
        </Paper>
      </Container>
    </div>
  );
};

export default RegisterPage;