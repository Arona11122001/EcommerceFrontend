import React from 'react';
import { 
  Card, 
  CardContent, 
  CardMedia, 
  Typography, 
  Button, 
  Box, 
  Chip,
  Rating,
  IconButton,
  useTheme
} from '@mui/material';
import { 
  ShoppingCartOutlined, 
  FavoriteOutlined,
  VisibilityOutlined 
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';

const ProductCard = ({ product, index = 0 }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    dispatch(addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity: 1
    }));
  };

  const handleViewProduct = () => {
    navigate(`/products/${product.id}`);
  };

  const handleToggleFavorite = (e) => {
    e.stopPropagation();
    // TODO: Implement favorite toggle
    console.log('Toggle favorite for product:', product.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
    >
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          cursor: 'pointer',
          borderRadius: 3,
          overflow: 'hidden',
          boxShadow: theme.palette.mode === 'dark' 
            ? '0 4px 20px rgba(255, 255, 255, 0.1)'
            : '0 4px 20px rgba(0, 0, 0, 0.1)',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            boxShadow: theme.palette.mode === 'dark'
              ? '0 8px 30px rgba(255, 255, 255, 0.15)'
              : '0 8px 30px rgba(0, 0, 0, 0.15)',
          },
        }}
        onClick={handleViewProduct}
      >
        {/* Image Container */}
        <Box sx={{ position: 'relative', overflow: 'hidden' }}>
          <CardMedia
            component="img"
            height="200"
            image={product.image}
            alt={product.name}
            sx={{
              objectFit: 'cover',
              transition: 'transform 0.3s ease-in-out',
              '&:hover': {
                transform: 'scale(1.1)',
              },
            }}
          />
          
          {/* Discount Badge */}
          {product.discount && (
            <Chip
              label={`-${product.discount}%`}
              color="error"
              size="small"
              sx={{
                position: 'absolute',
                top: 12,
                left: 12,
                fontWeight: 'bold',
              }}
            />
          )}

          {/* Quick Actions */}
          <Box
            sx={{
              position: 'absolute',
              top: 12,
              right: 12,
              display: 'flex',
              flexDirection: 'column',
              gap: 1,
              opacity: 0,
              transform: 'translateX(20px)',
              transition: 'all 0.3s ease-in-out',
              '.MuiCard-root:hover &': {
                opacity: 1,
                transform: 'translateX(0)',
              },
            }}
          >
            <IconButton
              size="small"
              sx={{
                bgcolor: 'rgba(255, 255, 255, 0.9)',
                '&:hover': {
                  bgcolor: 'rgba(255, 255, 255, 1)',
                  color: 'error.main',
                },
              }}
              onClick={handleToggleFavorite}
            >
              <FavoriteOutlined fontSize="small" />
            </IconButton>
            <IconButton
              size="small"
              sx={{
                bgcolor: 'rgba(255, 255, 255, 0.9)',
                '&:hover': {
                  bgcolor: 'rgba(255, 255, 255, 1)',
                  color: 'primary.main',
                },
              }}
              onClick={(e) => {
                e.stopPropagation();
                handleViewProduct();
              }}
            >
              <VisibilityOutlined fontSize="small" />
            </IconButton>
          </Box>

          {/* Stock Status */}
          {!product.inStock && (
            <Box
              sx={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                bgcolor: 'rgba(0, 0, 0, 0.8)',
                color: 'white',
                p: 1,
                textAlign: 'center',
              }}
            >
              <Typography variant="body2" fontWeight="bold">
                Rupture de stock
              </Typography>
            </Box>
          )}
        </Box>

        {/* Content */}
        <CardContent sx={{ flexGrow: 1, p: 2, pb: 1 }}>
          {/* Category */}
          <Typography variant="caption" color="text.secondary" gutterBottom>
            {product.category}
          </Typography>

          {/* Product Name */}
          <Typography 
            variant="h6" 
            component="h3" 
            gutterBottom
            sx={{
              fontWeight: 'bold',
              lineHeight: 1.3,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              minHeight: '2.6em',
            }}
          >
            {product.name}
          </Typography>

          {/* Rating */}
          {product.rating && (
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <Rating value={product.rating} precision={0.1} size="small" readOnly />
              <Typography variant="caption" color="text.secondary" sx={{ ml: 0.5 }}>
                ({product.reviewCount || 0})
              </Typography>
            </Box>
          )}

          {/* Price */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <Typography variant="h6" color="primary" fontWeight="bold">
              {product.price.toFixed(2)} €
            </Typography>
            {product.originalPrice && product.originalPrice > product.price && (
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{ textDecoration: 'line-through' }}
              >
                {product.originalPrice.toFixed(2)} €
              </Typography>
            )}
          </Box>
        </CardContent>

        {/* Action Button */}
        <Box sx={{ p: 2, pt: 0 }}>
          <Button
            fullWidth
            variant="contained"
            startIcon={<ShoppingCartOutlined />}
            onClick={handleAddToCart}
            disabled={!product.inStock}
            sx={{
              borderRadius: 2,
              py: 1,
              fontWeight: 'bold',
              background: product.inStock 
                ? 'linear-gradient(45deg, #1976d2 30%, #42a5f5 90%)'
                : undefined,
              '&:hover': product.inStock ? {
                background: 'linear-gradient(45deg, #1565c0 30%, #1e88e5 90%)',
              } : undefined,
            }}
          >
            {product.inStock ? 'Ajouter au panier' : 'Indisponible'}
          </Button>
        </Box>
      </Card>
    </motion.div>
  );
};

export default ProductCard;