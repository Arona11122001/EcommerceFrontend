import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Paper,
  Button,
  IconButton,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  Box,
  Alert,
  CircularProgress,
  Grid,
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Avatar,
  Fab,
  FormControl,
  InputLabel,
  Select,
  OutlinedInput,
  InputAdornment,
  Pagination
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Search as SearchIcon,
  Image as ImageIcon,
  FilterList as FilterIcon,
  Inventory as InventoryIcon
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { sellerAPI, categoryAPI } from '../../services/api';
import SellerLayout from './SellerLayout';
import ImageUpload from '../common/ImageUpload';
import useImageUpload from '../../hooks/useImageUpload';

const SellerProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  // États pour les filtres
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(6);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    stock: '',
    categoryId: '',
    imageUrl: ''
  });

  // État pour les images uploadées
  const [productImages, setProductImages] = useState([]);
  const { uploadSingleImage, uploading: imageUploading } = useImageUpload();

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [products, searchTerm, selectedCategory, selectedStatus]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      console.log('🔄 Chargement des produits vendeur...');
      const response = await sellerAPI.getProducts();
      console.log('✅ Produits vendeur récupérés:', response.data);
      
      // Vérifier si c'est un format paginé ou direct
      const productsData = Array.isArray(response.data) ? response.data : 
                          (Array.isArray(response.data.content) ? response.data.content : []);
      
      // Adapter les données de l'API au format attendu par le frontend
      const adaptedProducts = productsData.map(product => ({
        id: product.id,
        title: product.name, // name -> title
        description: product.description,
        price: product.price || 0, // Prix déjà en FCFA
        stock: product.stockQuantity || 0, // stockQuantity -> stock
        category: product.category || { id: null, name: 'Non classé' },
        status: product.isActive ? 'APPROVED' : 'PENDING', // Mapper isActive à status
        imageUrl: product.images && product.images.length > 0 
          ? product.images[0].url 
          : `https://images.unsplash.com/photo-1560472355-536de3962603?w=300&h=200&fit=crop&crop=center&q=60&auto=format`,
        createdAt: product.createdAt
      }));
      
      console.log('🔄 Données adaptées:', adaptedProducts);
      setProducts(adaptedProducts);
    } catch (error) {
      console.error('❌ Erreur lors du chargement des produits:', error);
      setError('Erreur lors du chargement des produits');
      
      // Données de démonstration
      const mockProducts = [
        {
          id: 1,
          title: 'Smartphone Galaxy Pro',
          description: 'Smartphone haut de gamme avec écran OLED 6.7"',
          price: 899.99,
          stock: 15,
          category: { id: 1, name: 'Electronics' },
          status: 'APPROVED',
          imageUrl: 'https://via.placeholder.com/300x200?text=Smartphone',
          createdAt: '2024-01-15'
        },
        {
          id: 2,
          title: 'Casque Audio Sans Fil',
          description: 'Casque Bluetooth avec réduction de bruit active',
          price: 299.99,
          stock: 8,
          category: { id: 1, name: 'Electronics' },
          status: 'PENDING',
          imageUrl: 'https://via.placeholder.com/300x200?text=Casque',
          createdAt: '2024-02-01'
        },
        {
          id: 3,
          title: 'T-shirt Bio Coton',
          description: 'T-shirt en coton biologique, plusieurs couleurs disponibles',
          price: 29.99,
          stock: 50,
          category: { id: 2, name: 'Clothing' },
          status: 'APPROVED',
          imageUrl: 'https://via.placeholder.com/300x200?text=T-shirt',
          createdAt: '2024-02-10'
        }
      ];
      setProducts(mockProducts);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      console.log('🔄 Chargement des catégories...');
      const response = await categoryAPI.getAll();
      console.log('✅ Catégories récupérées:', response.data);
      
      const categoriesData = Array.isArray(response.data) ? response.data : 
                            (Array.isArray(response.data.content) ? response.data.content : []);
      
      setCategories(categoriesData);
    } catch (error) {
      console.error('❌ Erreur lors du chargement des catégories:', error);
      
      // Catégories de démonstration
      const mockCategories = [
        { id: 1, name: 'Électronique', description: 'Appareils électroniques' },
        { id: 2, name: 'Smartphones', description: 'Téléphones portables et accessoires' },
        { id: 3, name: 'Ordinateurs', description: 'Ordinateurs portables et de bureau' },
        { id: 4, name: 'Vêtements', description: 'Mode et vêtements pour tous' }
      ];
      setCategories(mockCategories);
    }
  };

  const applyFilters = () => {
    let filtered = [...products];

    // Filtrage par recherche
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtrage par catégorie
    if (selectedCategory && selectedCategory !== 'all') {
      filtered = filtered.filter(product => {
        const categoryName = product.category?.name || product.category || '';
        return categoryName === selectedCategory;
      });
    }

    // Filtrage par statut
    if (selectedStatus && selectedStatus !== 'all') {
      filtered = filtered.filter(product => product.status === selectedStatus);
    }

    setFilteredProducts(filtered);
    setCurrentPage(1);
  };

  const handleOpenDialog = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        title: product.title,
        description: product.description,
        price: product.price?.toString() || '',
        stock: product.stock?.toString() || '',
        categoryId: product.category?.id?.toString() || '',
        imageUrl: product.imageUrl || ''
      });
      
      // Charger les images existantes du produit
      if (product.imageUrl) {
        setProductImages([{
          id: 'existing-1',
          url: product.imageUrl,
          isLocal: false,
          name: 'Image existante'
        }]);
      } else {
        setProductImages([]);
      }
    } else {
      setEditingProduct(null);
      setFormData({
        title: '',
        description: '',
        price: '',
        stock: '',
        categoryId: '',
        imageUrl: ''
      });
      setProductImages([]);
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingProduct(null);
    setError('');
    setProductImages([]);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Fonction pour gérer l'upload d'une image
  const handleImageUpload = async (file) => {
    try {
      const response = await uploadSingleImage(file);
      return {
        id: response.id || `uploaded-${Date.now()}`,
        url: response.url || response.data?.url,
        name: file.name,
        size: file.size,
        isLocal: false
      };
    } catch (error) {
      console.error('Erreur upload image:', error);
      throw error;
    }
  };

  const handleSubmit = async () => {
    try {
      // Adapter les données au format attendu par l'API backend
      const productData = {
        name: formData.title, // title -> name
        description: formData.description,
        price: parseFloat(formData.price), // Prix déjà en FCFA
        stockQuantity: parseInt(formData.stock), // stock -> stockQuantity
        categoryId: parseInt(formData.categoryId),
        // Ajouter d'autres champs requis par l'API
        brand: 'Generic',
        sku: `SKU-${Date.now()}`,
        isActive: true,
        isFeatured: false,
        requiresShipping: true
      };

      // Ajouter l'URL de la première image si elle existe
      if (productImages.length > 0) {
        productData.imageUrl = productImages[0].url;
      }

      console.log('📤 Envoi des données produit:', productData);
      console.log('🖼️ Images du produit:', productImages);

      let createdProduct;
      if (editingProduct) {
        await sellerAPI.updateProduct(editingProduct.id, productData);
        createdProduct = { ...editingProduct, ...productData };
      } else {
        const response = await sellerAPI.createProduct(productData);
        createdProduct = response.data;
      }

      // Si il y a plusieurs images, les associer au produit
      if (productImages.length > 1 && createdProduct?.id) {
        try {
          const additionalImages = productImages.slice(1).filter(img => img.file);
          if (additionalImages.length > 0) {
            const files = additionalImages.map(img => img.file);
            await sellerAPI.uploadProductImages(files, createdProduct.id);
            console.log('✅ Images supplémentaires uploadées');
          }
        } catch (imageError) {
          console.error('⚠️ Erreur upload images supplémentaires:', imageError);
          // Ne pas bloquer la création du produit pour une erreur d'images
        }
      }

      fetchProducts();
      handleCloseDialog();
    } catch (error) {
      setError('Erreur lors de la sauvegarde du produit');
      console.error('❌ Erreur sauvegarde produit:', error);
    }
  };

  const handleDelete = async (productId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
      try {
        await sellerAPI.deleteProduct(productId);
        fetchProducts();
      } catch (error) {
        setError('Erreur lors de la suppression du produit');
        console.error('Error deleting product:', error);
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toUpperCase()) {
      case 'APPROVED':
        return 'success';
      case 'PENDING':
        return 'warning';
      case 'REJECTED':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusLabel = (status) => {
    switch (status?.toUpperCase()) {
      case 'APPROVED':
        return 'Approuvé';
      case 'PENDING':
        return 'En attente';
      case 'REJECTED':
        return 'Rejeté';
      default:
        return status || 'Inconnu';
    }
  };

  // Pagination
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  if (loading && products.length === 0) {
    return (
      <SellerLayout>
        <Container sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
          <CircularProgress />
        </Container>
      </SellerLayout>
    );
  }

  return (
    <SellerLayout>
      <Container maxWidth="xl" sx={{ py: 4 }}>
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <InventoryIcon sx={{ fontSize: 40, color: 'primary.main', mr: 1 }} />
              <Box>
                <Typography variant="h4" component="h1" fontWeight="bold">
                  Mes Produits
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''} au total
                </Typography>
              </Box>
            </Box>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleOpenDialog()}
              sx={{ 
                borderRadius: 3,
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                boxShadow: '0 4px 20px rgba(102, 126, 234, 0.3)',
                '&:hover': {
                  boxShadow: '0 6px 25px rgba(102, 126, 234, 0.4)',
                }
              }}
            >
              Nouveau Produit
            </Button>
          </Box>
        </motion.div>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {/* Filtres */}
        <Paper sx={{ p: 3, mb: 4, borderRadius: 3 }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={4}>
              <TextField
                fullWidth
                placeholder="Rechercher un produit..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon />
                    </InputAdornment>
                  ),
                }}
                sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <FormControl fullWidth>
                <InputLabel>Catégorie</InputLabel>
                <Select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  input={<OutlinedInput label="Catégorie" />}
                  sx={{ borderRadius: 2 }}
                >
                  <MenuItem value="all">Toutes les catégories</MenuItem>
                  {categories.map((category) => (
                    <MenuItem key={category.id} value={category.name}>
                      {category.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <FormControl fullWidth>
                <InputLabel>Statut</InputLabel>
                <Select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  input={<OutlinedInput label="Statut" />}
                  sx={{ borderRadius: 2 }}
                >
                  <MenuItem value="all">Tous les statuts</MenuItem>
                  <MenuItem value="APPROVED">Approuvé</MenuItem>
                  <MenuItem value="PENDING">En attente</MenuItem>
                  <MenuItem value="REJECTED">Rejeté</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Paper>

        {/* Grille des produits */}
        <Grid container spacing={3}>
          {currentProducts.map((product, index) => (
            <Grid item xs={12} sm={6} lg={4} key={product.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card 
                  sx={{ 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    borderRadius: 3,
                    boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
                    transition: 'all 0.3s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                    }
                  }}
                >
                  <CardMedia
                    component="div"
                    sx={{
                      height: 200,
                      bgcolor: 'grey.100',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      position: 'relative'
                    }}
                  >
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.title}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : (
                      <Avatar sx={{ width: 60, height: 60, bgcolor: 'grey.300' }}>
                        <ImageIcon />
                      </Avatar>
                    )}
                    
                    <Chip
                      label={getStatusLabel(product.status)}
                      color={getStatusColor(product.status)}
                      size="small"
                      sx={{ position: 'absolute', top: 8, right: 8 }}
                    />
                  </CardMedia>
                  
                  <CardContent sx={{ flexGrow: 1, p: 3 }}>
                    <Typography variant="h6" component="h2" gutterBottom fontWeight="bold">
                      {product.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" paragraph>
                      {product.description}
                    </Typography>
                    
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="h5" color="primary" fontWeight="bold">
                        {product.price?.toLocaleString('fr-FR')} FCFA
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Stock: {product.stock} unités
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Catégorie: {product.category?.name || product.category}
                      </Typography>
                    </Box>
                  </CardContent>
                  
                  <CardActions sx={{ p: 2, pt: 0 }}>
                    <Button
                      size="small"
                      startIcon={<EditIcon />}
                      onClick={() => handleOpenDialog(product)}
                      sx={{ borderRadius: 2 }}
                    >
                      Modifier
                    </Button>
                    <Button
                      size="small"
                      startIcon={<DeleteIcon />}
                      onClick={() => handleDelete(product.id)}
                      color="error"
                      sx={{ borderRadius: 2 }}
                    >
                      Supprimer
                    </Button>
                  </CardActions>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Pagination */}
        {totalPages > 1 && (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Pagination
              count={totalPages}
              page={currentPage}
              onChange={(e, page) => setCurrentPage(page)}
              color="primary"
              size="large"
            />
          </Box>
        )}

        {filteredProducts.length === 0 && !loading && (
          <Paper sx={{ p: 6, textAlign: 'center', mt: 4, borderRadius: 3 }}>
            <InventoryIcon sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
            <Typography variant="h5" color="text.secondary" gutterBottom>
              Aucun produit trouvé
            </Typography>
            <Typography variant="body1" color="text.secondary" paragraph>
              {searchTerm || selectedCategory !== 'all' || selectedStatus !== 'all' 
                ? 'Aucun produit ne correspond à vos critères de recherche'
                : 'Commencez par ajouter votre premier produit'
              }
            </Typography>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={() => handleOpenDialog()}
              sx={{ mt: 2, borderRadius: 3 }}
            >
              Ajouter un produit
            </Button>
          </Paper>
        )}

        {/* Dialog pour créer/modifier un produit */}
        <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
          <DialogTitle sx={{ pb: 1 }}>
            <Typography variant="h5" component="div">
              {editingProduct ? 'Modifier le produit' : 'Nouveau produit'}
            </Typography>
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Titre du produit"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  multiline
                  rows={3}
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Prix (FCFA)"
                  name="price"
                  type="number"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Stock"
                  name="stock"
                  type="number"
                  value={formData.stock}
                  onChange={handleInputChange}
                  required
                  sx={{ '& .MuiOutlinedInput-root': { borderRadius: 2 } }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel>Catégorie</InputLabel>
                  <Select
                    name="categoryId"
                    value={formData.categoryId}
                    onChange={handleInputChange}
                    input={<OutlinedInput label="Catégorie" />}
                    sx={{ borderRadius: 2 }}
                  >
                    {categories.map((category) => (
                      <MenuItem key={category.id} value={category.id.toString()}>
                        {category.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <Typography variant="h6" gutterBottom sx={{ mt: 2 }}>
                  Images du produit
                </Typography>
                <ImageUpload
                  images={productImages}
                  onImagesChange={setProductImages}
                  maxImages={5}
                  maxSizeMB={5}
                  onUpload={handleImageUpload}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={handleCloseDialog} sx={{ borderRadius: 2 }}>
              Annuler
            </Button>
            <Button 
              onClick={handleSubmit} 
              variant="contained"
              sx={{ borderRadius: 2 }}
            >
              {editingProduct ? 'Modifier' : 'Créer'}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Bouton flottant pour mobile */}
        <Fab
          color="primary"
          aria-label="add"
          onClick={() => handleOpenDialog()}
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            display: { xs: 'flex', sm: 'none' },
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%)',
            }
          }}
        >
          <AddIcon />
        </Fab>
      </Container>
    </SellerLayout>
  );
};

export default SellerProducts;