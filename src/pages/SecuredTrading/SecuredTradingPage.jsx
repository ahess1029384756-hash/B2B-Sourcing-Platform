
import React, { useState, useEffect } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../firebase';
import {
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  IconButton,
  Badge,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Box,
  Skeleton,
} from '@mui/material';


import {
  Favorite,
  FavoriteBorder,
  ShoppingCart,
  Add,
  Remove,
  Close,
} from '@mui/icons-material';
import Swal from 'sweetalert2'; 
import './SecuredTradingPage.css';

const SecuredTradingPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState(null); 


  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user); 
    });

    return () => unsubscribe(); 
  }, []);

  useEffect(() => {
    fetch('http://localhost:3001/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  
  const toggleFavorite = (id, title) => {
    const wasFavorite = favorites.includes(id);
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((fid) => fid !== id) : [...prev, id]
    );

    if (wasFavorite) {
      Swal.fire({
        icon: 'info',
        title: 'Removed!',
        text: `"${title}" has been removed from favorites.`,
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
    } else {
      Swal.fire({
        icon: 'success',
        title: 'Added!',
        text: `"${title}" has been added to favorites!`,
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
      });
    }
  };

  
 const addToCart = (product) => {
  if (!currentUser) {
    Swal.fire({
      icon: 'warning',
      title: 'Login Required',
      text: 'You must sign in first to add items to cart!',
      confirmButtonText: 'Sign In',
      showCancelButton: true,
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        window.location.href = '/login';
      }
    });
    return;
  }

  
  setCart((prev) => {
    const existing = prev.find((item) => item.id === product.id);
    if (existing) {
      if (existing.quantity >= product.stock) {
        Swal.fire({
          icon: 'error',
          title: 'Stock Limit',
          text: 'Cannot add more than available stock!',
          timer: 2000,
          showConfirmButton: false,
        });
        return prev;
      }
      return prev.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }
   
    return [...prev, { id: product.id, quantity: 1 }];
  });

  
  Swal.fire({
    icon: 'success',
    title: 'Added!',
    text: `"${product.title}" added to cart!`,
    toast: true,
    position: 'top-end',
    showConfirmButton: false,
    timer: 2000,
    timerProgressBar: true,
  });
};

 
  const updateQuantity = (id, delta) => {
    const product = products.find((p) => p.id === id);
    if (!product) return;

    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            if (newQty < 1 || newQty > product.stock) return item;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

 
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

 
  const cartTotal = cart.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.id);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  
  const SkeletonCard = () => (
    <Grid item xs={12} sm={6} md={4} lg={3}>
      <Card className="product-card">
        <Skeleton variant="rectangular" height={240} animation="wave" />
        <CardContent>
          <Skeleton variant="text" width="80%" height={32} animation="wave" />
          <Skeleton variant="text" width="60%" animation="wave" />
          <Skeleton variant="text" width="70%" animation="wave" />
          <Box display="flex" justifyContent="space-between" mt={2}>
            <Skeleton variant="circular" width={40} height={40} />
            <Skeleton variant="circular" width={40} height={40} />
          </Box>
        </CardContent>
      </Card>
    </Grid>
  );

  return (
    <div className="secured-trading-page">
      {/* Top Bar */}
      <Box className="top-actions">
        <Box display="flex" alignItems="center" gap={3}>
          <Button variant="outlined" color="inherit">
            Join Free
          </Button>
          <Button variant="outlined" color="inherit">
            Sign In
          </Button>
        </Box>

        <Box display="flex" alignItems="center" gap={3}>
          <Badge badgeContent={favorites.length} color="error">
            <IconButton>
              <FavoriteBorder fontSize="large" />
            </IconButton>
          </Badge>

          <Badge badgeContent={cartItemCount} color="error">
            <IconButton onClick={() => setCartOpen(true)}>
              <ShoppingCart fontSize="large" />
            </IconButton>
          </Badge>
        </Box>
      </Box>

      {/* Title */}
      <Typography variant="h4" align="center" gutterBottom sx={{ my: 6 }}>
        Secured Trading Service Products
      </Typography>

      {/* Product with Skeleton */}
      <Grid container spacing={4} justifyContent="center">
        {loading
          ? 
            Array(12)
              .fill()
              .map((_, i) => <SkeletonCard key={i} />)
          : products.map((product) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
                <Card className="product-card">
                  {product.discount > 0 && (
                    <div className="discount-badge">
                      {product.discount}% OFF
                    </div>
                  )}

                  <CardMedia
                    component="img"
                    height="240"
                    image={product.image}
                    alt={product.title}
                    className="product-image"
                  />

                  <CardContent>
                    <Typography variant="h6" gutterBottom noWrap>
                      {product.title}
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                      {product.category}
                    </Typography>

                    <Box display="flex" alignItems="center" gap={1} my={1}>
                      <Typography variant="h6" color="primary">
                        US${product.price}
                      </Typography>
                      {product.discount > 0 && (
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ textDecoration: 'line-through' }}
                        >
                          US${(product.price / (1 - product.discount / 100)).toFixed(2)}
                        </Typography>
                      )}
                    </Box>

                    <Typography variant="body2" color="text.secondary">
                      Stock: {product.stock}
                    </Typography>

                    <Box className="product-actions">
                      <IconButton
                        onClick={() => toggleFavorite(product.id)}
                        color={favorites.includes(product.id) ? 'error' : 'default'}
                      >
                        {favorites.includes(product.id) ? <Favorite /> : <FavoriteBorder />}
                      </IconButton>

                      <IconButton color="primary" onClick={() => addToCart(product)}>
                        <ShoppingCart />
                      </IconButton>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
      </Grid>

      {/* Cart Drawer */}
      <Drawer anchor="right" open={cartOpen} onClose={() => setCartOpen(false)}>
        <Box className="cart-drawer" width={380}>
          <Box display="flex" justifyContent="space-between" alignItems="center" p={2}>
            <Typography variant="h6">Shopping Cart ({cartItemCount})</Typography>
            <IconButton onClick={() => setCartOpen(false)}>
              <Close />
            </IconButton>
          </Box>

          <List>
            {cart.length === 0 ? (
              <Typography align="center" p={4} color="text.secondary">
                Your cart is empty
              </Typography>
            ) : (
              cart.map((item) => {
                const product = products.find((p) => p.id === item.id);
                if (!product) return null;

                return (
                  <ListItem key={item.id}>
                    <ListItemText
                      primary={product.title}
                      secondary={`US$${product.price} × ${item.quantity}`}
                    />
                    <ListItemSecondaryAction>
                      <IconButton
                        size="small"
                        onClick={() => updateQuantity(item.id, -1)}
                        disabled={item.quantity <= 1}
                      >
                        <Remove />
                      </IconButton>
                      <Typography component="span" mx={1}>
                        {item.quantity}
                      </Typography>
                      <IconButton
                        size="small"
                        onClick={() => updateQuantity(item.id, 1)}
                        disabled={item.quantity >= product.stock}
                      >
                        <Add />
                      </IconButton>
                      <IconButton size="small" onClick={() => removeFromCart(item.id)}>
                        <Close />
                      </IconButton>
                    </ListItemSecondaryAction>
                  </ListItem>
                );
              })
            )}
          </List>

          {cart.length > 0 && (
            <Box p={2} borderTop="1px solid #eee">
              <Typography variant="h6" align="right">
                Total: US${cartTotal.toFixed(2)}
              </Typography>
              <Button fullWidth variant="contained" color="primary" sx={{ mt: 2 }}>
                Checkout
              </Button>
            </Box>
          )}
        </Box>
      </Drawer>
    </div>
  );
};

export default SecuredTradingPage;