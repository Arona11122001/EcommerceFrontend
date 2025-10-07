import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button,
  Chip,
  useTheme,
  useMediaQuery,
  Skeleton,
  Alert,
} from '@mui/material';
import {
  ShoppingCart,
  Star,
  Favorite,
  TrendingUp,
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import { addToCart } from '../store/slices/cartSlice';

const HomePage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    // Mock data pour les produits vedettes
    const mockProducts = [
      {
        id: 1,
        name: 'Smartphone Premium',
        price: 899.99,
        image: 'https://via.placeholder.com/300x200?text=Smartphone',
        rating: 4.5,
        category: 'Électronique',
        description: 'Un smartphone haut de gamme avec toutes les dernières fonctionnalités.',
        inStock: true,
      },
      {
        id: 2,
        name: 'Casque Audio Sans Fil',
        price: 199.99,
        image: 'https://via.placeholder.com/300x200?text=Casque',
        rating: 4.3,
        category: 'Audio',
        description: 'Casque audio sans fil avec réduction de bruit active.',
        inStock: true,
      },
      {
        id: 3,
        name: 'Ordinateur Portable',
        price: 1299.99,
        image: 'https://via.placeholder.com/300x200?text=Laptop',
        rating: 4.7,
        category: 'Informatique',
        description: 'Ordinateur portable performant pour le travail et les loisirs.',
        inStock: true,
      },
      {
        id: 4,
        name: 'Montre Connectée',
        price: 399.99,
        image: 'https://via.placeholder.com/300x200?text=Montre',
        rating: 4.2,
        category: 'Accessoires',
        description: 'Montre connectée avec suivi de la santé et notifications.',
        inStock: false,
      },
    ];
    
    // Simuler un appel API
    const loadProducts = async () => {
      try {
        setLoading(true);
        // Ici vous feriez l'appel à votre API
        // const response = await productAPI.getFeaturedProducts();
        await new Promise(resolve => setTimeout(resolve, 1000)); // Simule le délai réseau
        setFeaturedProducts(mockProducts);
      } catch (err) {
        setError('Erreur lors du chargement des produits');
      } finally {
        setLoading(false);
      }
    };
    
    loadProducts();
  }, []);
  
  const handleAddToCart = (product) => {
    dispatch(addToCart({ product, quantity: 1 }));
  };
  
  const ProductCard = ({ product, index }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: theme.shadows[8],
          },
        }}
        onClick={() => navigate(`/product/${product.id}`)}
      >
        <CardMedia
          component="img"
          height="200"
          image={product.image}
          alt={product.name}
          sx={{ objectFit: 'cover' }}
        />
        <CardContent sx={{ flexGrow: 1, p: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
            <Chip 
              label={product.category} 
              size="small" 
              color="primary" 
              variant="outlined" 
            />
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Star sx={{ color: 'gold', fontSize: 16 }} />
              <Typography variant="caption" color="text.secondary">
                {product.rating}
              </Typography>
            </Box>
          </Box>
          
          <Typography variant="h6" component="h3" gutterBottom noWrap>
            {product.name}
          </Typography>
          
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2, height: 40, overflow: 'hidden' }}>
            {product.description}
          </Typography>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 'auto' }}>
            <Typography variant="h6" color="primary" fontWeight="bold">
              {product.price.toFixed(2)} €
            </Typography>
            
            {product.inStock ? (
              <Button
                variant="contained"
                size="small"
                startIcon={<ShoppingCart />}
                onClick={(e) => {
                  e.stopPropagation();
                  handleAddToCart(product);
                }}
                sx={{ textTransform: 'none' }}
              >
                Ajouter
              </Button>
            ) : (
              <Chip label="Rupture" color="error" size="small" />
            )}
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  );
  
  const HeroSection = () => (
    <Box
      sx={{
        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.secondary.main} 100%)`,
        color: 'white',
        py: { xs: 6, md: 10 },
        mb: 6,
        borderRadius: '0 0 50px 50px',
      }}
    >
      <Container maxWidth="lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <Typography
            variant={isMobile ? 'h3' : 'h2'}
            component="h1"
            gutterBottom
            textAlign="center"
            sx={{ fontWeight: 'bold', mb: 2 }}
          >
            Bienvenue sur notre Marketplace
          </Typography>
          <Typography
            variant={isMobile ? 'h6' : 'h5'}
            textAlign="center"
            sx={{ mb: 4, opacity: 0.9 }}
          >
            Découvrez des milliers de produits de qualité à des prix exceptionnels
          </Typography>
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
            <Button
              variant="contained"
              size="large"
              sx={{
                background: 'linear-gradient(45deg, #ff6b35 30%, #f7931e 90%)',
                color: 'white',
                fontWeight: 'bold',
                px: 4,
                py: 1.5,
                borderRadius: 3,
                boxShadow: '0 4px 15px rgba(255, 107, 53, 0.4)',
                '&:hover': { 
                  background: 'linear-gradient(45deg, #e55a2b 30%, #e8851a 90%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 20px rgba(255, 107, 53, 0.5)',
                },
                textTransform: 'none',
                transition: 'all 0.3s ease',
              }}
              startIcon={<TrendingUp />}
            >
              Voir les Tendances
            </Button>
            <Button
              variant="contained"
              size="large"
              sx={{
                background: 'linear-gradient(45deg, #e91e63 30%, #ad1457 90%)',
                color: 'white',
                fontWeight: 'bold',
                px: 4,
                py: 1.5,
                borderRadius: 3,
                boxShadow: '0 4px 15px rgba(233, 30, 99, 0.4)',
                backdropFilter: 'blur(10px)',
                '&:hover': { 
                  background: 'linear-gradient(45deg, #c2185b 30%, #880e4f 90%)',
                  transform: 'translateY(-2px)',
                  boxShadow: '0 6px 20px rgba(233, 30, 99, 0.5)',
                },
                textTransform: 'none',
                transition: 'all 0.3s ease',
              }}
              startIcon={<Favorite />}
            >
              Nos Coups de Cœur
            </Button>
          </Box>
        </motion.div>
      </Container>
    </Box>
  );
  
  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }
  
  return (
    <>
      <HeroSection />
      
      <Container maxWidth="lg" sx={{ pb: 6 }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <Typography
            variant="h4"
            component="h2"
            gutterBottom
            textAlign="center"
            sx={{ mb: 4, fontWeight: 'bold' }}
          >
            Produits Vedettes
          </Typography>
          
          <Grid container spacing={3}>
            {loading ? (
              // Skeletons pendant le chargement
              Array.from({ length: 4 }).map((_, index) => (
                <Grid item xs={12} sm={6} md={3} key={index}>
                  <Card>
                    <Skeleton variant="rectangular" height={200} />
                    <CardContent>
                      <Skeleton variant="text" />
                      <Skeleton variant="text" width="60%" />
                      <Skeleton variant="text" />
                    </CardContent>
                  </Card>
                </Grid>
              ))
            ) : (
              featuredProducts.map((product, index) => (
                <Grid item xs={12} sm={6} md={3} key={product.id}>
                  <ProductCard product={product} index={index} />
                </Grid>
              ))
            )}
          </Grid>
        </motion.div>
      </Container>
    </>
  );
};

export default HomePage;