import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Button,
  IconButton,
  Divider,
  Paper,
  Avatar,
  Chip,
  useTheme
} from '@mui/material';
import {
  ShoppingCartOutlined,
  Add,
  Remove,
  DeleteOutlined,
  ArrowBack,
  ShoppingBagOutlined
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { updateQuantity, removeFromCart, clearCart } from '../store/slices/cartSlice';


const CartPage = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, total, itemCount } = useSelector((state) => state.cart);

  const handleQuantityChange = (id, newQuantity) => {
    if (newQuantity <= 0) {
      dispatch(removeFromCart(id));
    } else {
      dispatch(updateQuantity({ id, quantity: newQuantity }));
    }
  };

  const handleRemoveItem = (id) => {
    dispatch(removeFromCart(id));
  };

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Paper
            elevation={4}
            sx={{
              p: 6,
              textAlign: 'center',
              borderRadius: 3,
              background: theme.palette.mode === 'dark' 
                ? 'linear-gradient(145deg, #1e1e1e 0%, #2d2d2d 100%)'
                : 'linear-gradient(145deg, #ffffff 0%, #f5f5f5 100%)',
            }}
          >
            <Avatar
              sx={{
                width: 80,
                height: 80,
                bgcolor: 'primary.main',
                mx: 'auto',
                mb: 3,
              }}
            >
              <ShoppingCartOutlined fontSize="large" />
            </Avatar>
            <Typography variant="h4" gutterBottom fontWeight="bold">
              Votre panier est vide
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              Découvrez nos produits et ajoutez vos articles préférés au panier
            </Typography>
            <Button
              variant="contained"
              size="large"
              startIcon={<ArrowBack />}
              onClick={() => navigate('/')}
              sx={{
                mt: 2,
                px: 4,
                py: 1.5,
                borderRadius: 2,
                background: 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #1565c0 30%, #1e88e5 90%)',
                }
              }}
            >
              Continuer les achats
            </Button>
          </Paper>
        </motion.div>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            Mon Panier
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Chip 
              label={`${itemCount} article${itemCount > 1 ? 's' : ''}`} 
              color="primary" 
            />
            <Button
              color="error"
              size="small"
              onClick={handleClearCart}
              startIcon={<DeleteOutlined />}
            >
              Vider le panier
            </Button>
          </Box>
        </Box>

        <Grid container spacing={4}>
          {/* Cart Items */}
          <Grid item xs={12} md={8}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card elevation={4} sx={{ borderRadius: 3 }}>
                    <CardContent sx={{ p: 3 }}>
                      <Grid container spacing={3} alignItems="center">
                        {/* Product Image */}
                        <Grid item xs={12} sm={3}>
                          <Box
                            component="img"
                            src={item.image}
                            alt={item.name}
                            sx={{
                              width: '100%',
                              height: 120,
                              objectFit: 'cover',
                              borderRadius: 2,
                            }}
                          />
                        </Grid>

                        {/* Product Info */}
                        <Grid item xs={12} sm={5}>
                          <Typography variant="h6" fontWeight="bold" gutterBottom>
                            {item.name}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" gutterBottom>
                            {item.category}
                          </Typography>
                          <Typography variant="h6" color="primary" fontWeight="bold">
                            {item.price.toFixed(2)} €
                          </Typography>
                        </Grid>

                        {/* Quantity Controls */}
                        <Grid item xs={12} sm={3}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, justifyContent: 'center' }}>
                            <IconButton
                              size="small"
                              onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                              sx={{ border: '1px solid', borderColor: 'divider' }}
                            >
                              <Remove />
                            </IconButton>
                            <Typography
                              variant="h6"
                              sx={{ 
                                minWidth: 40, 
                                textAlign: 'center',
                                fontWeight: 'bold'
                              }}
                            >
                              {item.quantity}
                            </Typography>
                            <IconButton
                              size="small"
                              onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                              sx={{ border: '1px solid', borderColor: 'divider' }}
                            >
                              <Add />
                            </IconButton>
                          </Box>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            textAlign="center"
                            sx={{ mt: 1 }}
                          >
                            Sous-total: {(item.price * item.quantity).toFixed(2)} €
                          </Typography>
                        </Grid>

                        {/* Remove Button */}
                        <Grid item xs={12} sm={1}>
                          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
                            <IconButton
                              color="error"
                              onClick={() => handleRemoveItem(item.id)}
                            >
                              <DeleteOutlined />
                            </IconButton>
                          </Box>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </Box>
          </Grid>

          {/* Order Summary */}
          <Grid item xs={12} md={4}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Card 
                elevation={8} 
                sx={{ 
                  borderRadius: 3,
                  position: 'sticky',
                  top: 100,
                  background: theme.palette.mode === 'dark' 
                    ? 'linear-gradient(145deg, #1e1e1e 0%, #2d2d2d 100%)'
                    : 'linear-gradient(145deg, #ffffff 0%, #f5f5f5 100%)',
                }}
              >
                <CardContent sx={{ p: 3 }}>
                  <Typography variant="h5" fontWeight="bold" gutterBottom>
                    Résumé de la commande
                  </Typography>
                  
                  <Divider sx={{ my: 2 }} />
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="body1">
                      Sous-total ({itemCount} articles)
                    </Typography>
                    <Typography variant="body1" fontWeight="bold">
                      {total.toFixed(2)} €
                    </Typography>
                  </Box>
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="body1">
                      Livraison
                    </Typography>
                    <Typography variant="body1" fontWeight="bold" color="success.main">
                      Gratuite
                    </Typography>
                  </Box>
                  
                  <Divider sx={{ my: 2 }} />
                  
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                    <Typography variant="h6" fontWeight="bold">
                      Total
                    </Typography>
                    <Typography variant="h6" fontWeight="bold" color="primary">
                      {total.toFixed(2)} €
                    </Typography>
                  </Box>
                  
                  <Button
                    fullWidth
                    variant="contained"
                    size="large"
                    startIcon={<ShoppingBagOutlined />}
                    onClick={handleCheckout}
                    sx={{
                      py: 1.5,
                      borderRadius: 2,
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      background: 'linear-gradient(45deg, #4caf50 30%, #66bb6a 90%)',
                      boxShadow: '0 3px 5px 2px rgba(76, 175, 80, .3)',
                      '&:hover': {
                        background: 'linear-gradient(45deg, #388e3c 30%, #4caf50 90%)',
                        boxShadow: '0 6px 10px 2px rgba(76, 175, 80, .3)',
                      },
                    }}
                  >
                    Passer la commande
                  </Button>
                  
                  <Button
                    fullWidth
                    variant="outlined"
                    size="large"
                    startIcon={<ArrowBack />}
                    onClick={() => navigate('/')}
                    sx={{
                      mt: 2,
                      py: 1.5,
                      borderRadius: 2,
                      fontWeight: 'bold',
                    }}
                  >
                    Continuer les achats
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        </Grid>
      </motion.div>
    </Container>
  );
};

export default CartPage;