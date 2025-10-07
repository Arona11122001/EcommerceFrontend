import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
  Container,
  Grid,
  Card,
  CardMedia,
  Typography,
  Box,
  Button,
  Chip,
  Rating,

  IconButton,
  Breadcrumbs,
  Link,
  Alert,
  Skeleton,
  Tabs,
  Tab,
  useTheme
} from '@mui/material';
import {
  ShoppingCartOutlined,
  FavoriteOutlined,
  ShareOutlined,
  Add,
  Remove,
  LocalShippingOutlined,
  SecurityOutlined,
  AssignmentReturn
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { addToCart } from '../store/slices/cartSlice';

const ProductPage = () => {
  const theme = useTheme();
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [tabValue, setTabValue] = useState(0);
  const [addedToCart, setAddedToCart] = useState(false);

  // Mock product data - remplacez par un appel API réel
  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      // Simuler un appel API
      setTimeout(() => {
        setProduct({
          id: id,
          name: 'iPhone 15 Pro Max',
          category: 'Smartphones',
          price: 1229.99,
          originalPrice: 1399.99,
          discount: 12,
          rating: 4.8,
          reviewCount: 2156,
          inStock: true,
          stockQuantity: 15,
          images: [
            'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
            'https://images.unsplash.com/photo-1588872658578-3e0b4bd7f0b8?w=500',
            'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
          ],
          features: [
            'Écran Super Retina XDR 6,7"',
            'Puce A17 Pro avec GPU 6 cœurs',
            'Système de triple caméra Pro',
            '256GB de stockage',
            'Compatible 5G',
            'Face ID avancé'
          ],
          description: 'L\'iPhone 15 Pro Max redéfinit les possibilités avec sa puce A17 Pro révolutionnaire, son système de caméra Pro avancé et son design en titane de qualité aérospatiale.',
          specifications: {
            'Écran': '6,7 pouces Super Retina XDR',
            'Processeur': 'Apple A17 Pro',
            'Stockage': '256 GB',
            'Caméra': 'Triple 48MP + 12MP + 12MP',
            'Batterie': 'Jusqu\'à 29h de lecture vidéo',
            'OS': 'iOS 17'
          },
          seller: {
            name: 'Apple Store Officiel',
            rating: 4.9,
            verified: true
          }
        });
        setLoading(false);
      }, 1000);
    };

    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    dispatch(addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      quantity: quantity
    }));
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 3000);
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stockQuantity) {
      setQuantity(newQuantity);
    }
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Skeleton variant="rectangular" height={400} />
          </Grid>
          <Grid item xs={12} md={6}>
            <Skeleton variant="text" height={60} />
            <Skeleton variant="text" height={40} />
            <Skeleton variant="text" height={80} />
            <Skeleton variant="rectangular" height={60} />
          </Grid>
        </Grid>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error">Produit non trouvé</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {/* Breadcrumbs */}
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link color="inherit" href="/">
          Accueil
        </Link>
        <Link color="inherit" href="/products">
          Produits
        </Link>
        <Typography color="text.primary">{product.name}</Typography>
      </Breadcrumbs>

      {addedToCart && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Produit ajouté au panier avec succès !
        </Alert>
      )}

      <Grid container spacing={4}>
        {/* Images */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card elevation={4}>
              <CardMedia
                component="img"
                height="400"
                image={product.images[selectedImage]}
                alt={product.name}
                sx={{ objectFit: 'cover' }}
              />
            </Card>
            <Box sx={{ display: 'flex', gap: 1, mt: 2, justifyContent: 'center' }}>
              {product.images.map((image, index) => (
                <Card
                  key={index}
                  sx={{
                    width: 80,
                    height: 80,
                    cursor: 'pointer',
                    border: selectedImage === index ? `2px solid ${theme.palette.primary.main}` : 'none'
                  }}
                  onClick={() => setSelectedImage(index)}
                >
                  <CardMedia
                    component="img"
                    height="80"
                    image={image}
                    alt={`${product.name} ${index + 1}`}
                    sx={{ objectFit: 'cover' }}
                  />
                </Card>
              ))}
            </Box>
          </motion.div>
        </Grid>

        {/* Product Info */}
        <Grid item xs={12} md={6}>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Box sx={{ mb: 2 }}>
              <Chip 
                label={product.category} 
                size="small" 
                color="primary" 
                variant="outlined" 
              />
              {product.seller.verified && (
                <Chip 
                  label="Vendeur Vérifié" 
                  size="small" 
                  color="success" 
                  sx={{ ml: 1 }}
                />
              )}
            </Box>

            <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
              {product.name}
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Rating value={product.rating} precision={0.1} readOnly />
              <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                ({product.reviewCount} avis)
              </Typography>
            </Box>

            <Box sx={{ mb: 3 }}>
              <Typography variant="h4" color="primary" fontWeight="bold" component="span">
                {product.price.toFixed(2)} €
              </Typography>
              {product.originalPrice && (
                <>
                  <Typography
                    variant="h6"
                    color="text.secondary"
                    sx={{ textDecoration: 'line-through', ml: 2 }}
                    component="span"
                  >
                    {product.originalPrice.toFixed(2)} €
                  </Typography>
                  <Chip
                    label={`-${product.discount}%`}
                    color="error"
                    size="small"
                    sx={{ ml: 1 }}
                  />
                </>
              )}
            </Box>

            <Typography variant="body1" color="text.secondary" paragraph>
              {product.description}
            </Typography>

            {/* Features */}
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                Caractéristiques principales
              </Typography>
              {product.features.map((feature, index) => (
                <Typography key={index} variant="body2" sx={{ mb: 0.5 }}>
                  • {feature}
                </Typography>
              ))}
            </Box>

            {/* Stock Status */}
            <Box sx={{ mb: 3 }}>
              {product.inStock ? (
                <Chip 
                  label={`En stock (${product.stockQuantity} disponibles)`} 
                  color="success" 
                />
              ) : (
                <Chip label="Rupture de stock" color="error" />
              )}
            </Box>

            {/* Quantity Selector */}
            {product.inStock && (
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle1" gutterBottom>
                  Quantité
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <IconButton 
                    onClick={() => handleQuantityChange(-1)}
                    disabled={quantity <= 1}
                    sx={{ border: '1px solid', borderColor: 'divider' }}
                  >
                    <Remove />
                  </IconButton>
                  <Typography variant="h6" sx={{ minWidth: 40, textAlign: 'center' }}>
                    {quantity}
                  </Typography>
                  <IconButton 
                    onClick={() => handleQuantityChange(1)}
                    disabled={quantity >= product.stockQuantity}
                    sx={{ border: '1px solid', borderColor: 'divider' }}
                  >
                    <Add />
                  </IconButton>
                </Box>
              </Box>
            )}

            {/* Action Buttons */}
            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
              <Button
                variant="contained"
                size="large"
                startIcon={<ShoppingCartOutlined />}
                onClick={handleAddToCart}
                disabled={!product.inStock}
                sx={{ 
                  flex: 1,
                  py: 1.5,
                  background: 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #1565c0 30%, #1e88e5 90%)',
                  }
                }}
              >
                Ajouter au panier
              </Button>
              <IconButton color="primary" size="large">
                <FavoriteOutlined />
              </IconButton>
              <IconButton color="primary" size="large">
                <ShareOutlined />
              </IconButton>
            </Box>

            {/* Shipping Info */}
            <Box sx={{ p: 2, bgcolor: 'background.paper', borderRadius: 2, border: '1px solid', borderColor: 'divider' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <LocalShippingOutlined color="primary" sx={{ mr: 1 }} />
                <Typography variant="body2">
                  Livraison gratuite pour les commandes de plus de 50€
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                <SecurityOutlined color="primary" sx={{ mr: 1 }} />
                <Typography variant="body2">
                  Paiement sécurisé
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <AssignmentReturn color="primary" sx={{ mr: 1 }} />
                <Typography variant="body2">
                  Retour gratuit sous 30 jours
                </Typography>
              </Box>
            </Box>
          </motion.div>
        </Grid>
      </Grid>

      {/* Product Details Tabs */}
      <Box sx={{ mt: 6 }}>
        <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
          <Tab label="Description" />
          <Tab label="Spécifications" />
          <Tab label="Avis" />
        </Tabs>

        <Box sx={{ mt: 3 }}>
          {tabValue === 0 && (
            <Typography variant="body1">
              {product.description}
            </Typography>
          )}
          {tabValue === 1 && (
            <Box>
              {Object.entries(product.specifications).map(([key, value]) => (
                <Box key={key} sx={{ display: 'flex', py: 1, borderBottom: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="body1" fontWeight="bold" sx={{ minWidth: 150 }}>
                    {key}
                  </Typography>
                  <Typography variant="body1">
                    {value}
                  </Typography>
                </Box>
              ))}
            </Box>
          )}
          {tabValue === 2 && (
            <Typography variant="body1">
              Section des avis en cours de développement...
            </Typography>
          )}
        </Box>
      </Box>
    </Container>
  );
};

export default ProductPage;