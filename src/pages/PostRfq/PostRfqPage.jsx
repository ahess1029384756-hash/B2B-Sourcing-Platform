
import React, { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Paper,
  Grid,
  LinearProgress,
  Alert,
  CircularProgress,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import './PostRfqPage.css';

const PostRfqPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    productName: '',
    category: '',
    quantity: '',
    unit: '40\' HQ Container',
    tradeTerms: '',
    targetPrice: '',
    currency: 'EUR',
    maxBudget: '',
    budgetCurrency: 'USD',
    details: '',
    shippingMethod: '',
    destination: '',
    leadTime: '',
    paymentTerms: '',
  });

  const [uploadedFiles, setUploadedFiles] = useState(0);

  
  const requiredFields = [
    formData.productName,
    formData.category,
    formData.quantity,
    formData.tradeTerms,
    formData.details,
    formData.shippingMethod,
    formData.destination,
    formData.paymentTerms,
  ];

  const filledCount = requiredFields.filter(field => field.trim() !== '').length;
  const completeness = (filledCount / requiredFields.length) * 100;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (filledCount < requiredFields.length) {
      alert('Please fill in all required fields (marked with *)');
      return;
    }

    
    alert('RFQ submitted successfully!');
    navigate('/');
  };

  return (
    <div className="post-rfq-page">
      <Box className="rfq-container">
        <Typography variant="h5" gutterBottom sx={{ mb: 2 }}>
          Tell suppliers what you need
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
          The more specific your information, the faster response you will get.
        </Typography>

        <Grid container spacing={4}>
          {/* Left Form */}
          <Grid item xs={12} lg={8}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
              <Typography variant="h6" gutterBottom>
                Basic Product Information
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    label="Product Name"
                    name="productName"
                    value={formData.productName}
                    onChange={handleChange}
                    placeholder="e.g. lamb"
                  />
                </Grid>

                <Grid item xs={12}>
                  <FormControl fullWidth required>
                    <InputLabel>Category</InputLabel>
                    <Select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      label="Category"
                    >
                      <MenuItem value="Agriculture & Food">Agriculture & Food</MenuItem>
                      <MenuItem value="Frozen Food">Frozen Food</MenuItem>
                      <MenuItem value="Frozen Meat">Frozen Meat & Preparation</MenuItem>
                      {/* Add more categories */}
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    required
                    fullWidth
                    label="Purchase Quantity"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="10"
                  />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth>
                    <InputLabel>Unit</InputLabel>
                    <Select
                      name="unit"
                      value={formData.unit}
                      onChange={handleChange}
                    >
                      <MenuItem value="40' HQ Container">40' HQ Container</MenuItem>
                      <MenuItem value="Piece">Piece</MenuItem>
                      <MenuItem value="Ton">Ton</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <FormControl fullWidth required>
                    <InputLabel>Trade Terms</InputLabel>
                    <Select
                      name="tradeTerms"
                      value={formData.tradeTerms}
                      onChange={handleChange}
                    >
                      <MenuItem value="FCA">FCA</MenuItem>
                      <MenuItem value="FOB">FOB</MenuItem>
                      <MenuItem value="CIF">CIF</MenuItem>
                      <MenuItem value="EXW">EXW</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Box display="flex" gap={2}>
                    <TextField
                      fullWidth
                      label="Target Unit Price"
                      name="targetPrice"
                      value={formData.targetPrice}
                      onChange={handleChange}
                      placeholder="76375"
                    />
                    <FormControl sx={{ minWidth: 120 }}>
                      <InputLabel>Currency</InputLabel>
                      <Select
                        name="currency"
                        value={formData.currency}
                        onChange={handleChange}
                      >
                        <MenuItem value="EUR">EUR</MenuItem>
                        <MenuItem value="USD">USD</MenuItem>
                        <MenuItem value="GBP">GBP</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>
                </Grid>

                <Grid item xs={12}>
                  <Box display="flex" gap={2}>
                    <FormControl sx={{ minWidth: 120 }}>
                      <InputLabel>Max Budget</InputLabel>
                      <Select
                        name="maxBudget"
                        value={formData.maxBudget}
                        onChange={handleChange}
                      >
                        <MenuItem value="<1000">&lt;1000</MenuItem>
                        <MenuItem value="1000-5000">1000-5000</MenuItem>
                        <MenuItem value=">5000">&gt;5000</MenuItem>
                      </Select>
                    </FormControl>
                    <FormControl sx={{ minWidth: 120 }}>
                      <InputLabel>Currency</InputLabel>
                      <Select
                        name="budgetCurrency"
                        value={formData.budgetCurrency}
                        onChange={handleChange}
                      >
                        <MenuItem value="USD">USD</MenuItem>
                        <MenuItem value="EUR">EUR</MenuItem>
                      </Select>
                    </FormControl>
                  </Box>
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    multiline
                    rows={4}
                    label="Details"
                    name="details"
                    value={formData.details}
                    onChange={handleChange}
                    placeholder="Describe the product you want to source. You may include: Color, Material, Size, Weight, Packaging and certificate requirements and/or others."
                  />
                </Grid>

                <Grid item xs={12}>
                  <Box className="upload-area">
                    <Typography variant="body2">
                      Upload product images or files ({uploadedFiles}/3)
                    </Typography>
                    <Button variant="outlined" component="label">
                      Upload
                      <input type="file" hidden multiple accept="image/*,.pdf" />
                    </Button>
                  </Box>
                </Grid>
              </Grid>

              <Typography variant="h6" gutterBottom sx={{ mt: 6 }}>
                Shipping and Payment
              </Typography>

              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <FormControl fullWidth required>
                    <InputLabel>Shipping Method</InputLabel>
                    <Select
                      name="shippingMethod"
                      value={formData.shippingMethod}
                      onChange={handleChange}
                    >
                      <MenuItem value="Air freight">Air freight</MenuItem>
                      <MenuItem value="Sea freight">Sea freight</MenuItem>
                      <MenuItem value="Express">Express</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    required
                    fullWidth
                    label="Destination"
                    name="destination"
                    value={formData.destination}
                    onChange={handleChange}
                    placeholder="Egypt"
                  />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Lead Time"
                    name="leadTime"
                    value={formData.leadTime}
                    onChange={handleChange}
                    placeholder="Ship in ___ day(s) after supplier receives the initial payment."
                  />
                </Grid>

                <Grid item xs={12}>
                  <FormControl fullWidth required>
                    <InputLabel>Payment Terms</InputLabel>
                    <Select
                      name="paymentTerms"
                      value={formData.paymentTerms}
                      onChange={handleChange}
                    >
                      <MenuItem value="T/T">T/T</MenuItem>
                      <MenuItem value="L/C">L/C</MenuItem>
                      <MenuItem value="PayPal">PayPal</MenuItem>
                      <MenuItem value="Western Union">Western Union</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
              </Grid>

              <Button
                type="submit"
                variant="contained"
                size="large"
                sx={{
                  mt: 6,
                  py: 2,
                  fontSize: '1.2rem',
                  backgroundColor: '#ff5000',
                  '&:hover': { backgroundColor: '#e64500' },
                }}
                fullWidth
                onClick={handleSubmit}
              >
                Submit
              </Button>
            </Paper>
          </Grid>

          {/* Right Completeness Meter */}
          <Grid item xs={12} lg={4}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 3, textAlign: 'center' }}>
              <Typography variant="h6" gutterBottom>
                Completeness
              </Typography>

              <Box position="relative" display="inline-flex">
                <CircularProgress
                  variant="determinate"
                  value={completeness}
                  size={120}
                  thickness={5}
                  sx={{ color: completeness === 100 ? '#4caf50' : '#ff5000' }}
                />
                <Box
                  top={0}
                  left={0}
                  bottom={0}
                  right={0}
                  position="absolute"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                >
                  <Typography variant="h6" component="div" color="text.secondary">
                    {completeness === 100 ? 'Complete' : 'Incomplete'}
                  </Typography>
                </Box>
              </Box>

              <Typography variant="body2" color="text.secondary" sx={{ mt: 3 }}>
                The more precise information you write,<br />
                the better response you will get.
              </Typography>

              <Alert severity="info" sx={{ mt: 3 }}>
                Please fill in the required fields before submitting:
                <ul style={{ margin: '8px 0', paddingLeft: '20px' }}>
                  <li>Details</li>
                </ul>
              </Alert>
            </Paper>
          </Grid>
        </Grid>
      </Box>
    </div>
  );
};

export default PostRfqPage;