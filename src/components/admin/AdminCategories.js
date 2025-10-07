import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  Grid,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Avatar,
  Chip,
  useTheme,
  useMediaQuery,
  FormControlLabel,
  Switch,
  Tooltip,
  Menu,
  MenuItem,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  MoreVert as MoreVertIcon,
  Category as CategoryIcon,
  ExpandMore as ExpandMoreIcon,
  Visibility as VisibilityIcon,
  VisibilityOff as VisibilityOffIcon,
  DragIndicator as DragIcon
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import AdminLayout from './AdminLayout';
import { adminAPI } from '../../services/api';

const AdminCategories = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // États pour le formulaire
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    isActive: true,
    sortOrder: 0,
    parentId: null
  });

  // Récupération des données de catégories depuis l'API
  useEffect(() => {
    const fetchCategories = async () => {
      setLoading(true);
      try {
        const response = await adminAPI.getCategories();
        console.log('Categories API response:', response.data); // Debug log
        
        // S'assurer que categoriesData est un tableau
        const categoriesData = Array.isArray(response.data) ? response.data : 
                             (response.data.content ? response.data.content : []);
        
        setCategories(categoriesData);
        setLoading(false);
      } catch (error) {
        console.error('Erreur lors de la récupération des catégories:', error);
        // En cas d'erreur API, on utilise des données de démonstration
        const mockCategories = [
          {
            id: 1,
            name: 'Électronique',
            description: 'Appareils électroniques et gadgets',
            isActive: true,
            sortOrder: 1,
            parentId: null,
            productsCount: 156,
            children: [
              {
                id: 11,
                name: 'Smartphones',
                description: 'Téléphones mobiles intelligents',
                isActive: true,
                sortOrder: 1,
                parentId: 1,
                productsCount: 45
              }
            ]
          },
          {
            id: 2,
            name: 'Mode',
            description: 'Vêtements et accessoires de mode',
            isActive: true,
            sortOrder: 2,
            parentId: null,
            productsCount: 289,
            children: []
          }
        ];
        setCategories(mockCategories);
        setLoading(false);
      }
    };
    
    fetchCategories();
  }, []);

  const handleOpenDialog = (category = null, parentId = null) => {
    if (category) {
      setEditingCategory(category);
      setFormData({
        name: category.name,
        description: category.description,
        isActive: category.isActive,
        sortOrder: category.sortOrder,
        parentId: category.parentId
      });
    } else {
      setEditingCategory(null);
      setFormData({
        name: '',
        description: '',
        isActive: true,
        sortOrder: 0,
        parentId: parentId
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingCategory(null);
  };

  const handleSaveCategory = () => {
    if (editingCategory) {
      // Mettre à jour la catégorie existante
      const updateCategory = (cats) => {
        return cats.map(cat => {
          if (cat.id === editingCategory.id) {
            return { ...cat, ...formData };
          }
          if (cat.children) {
            return { ...cat, children: updateCategory(cat.children) };
          }
          return cat;
        });
      };
      setCategories(updateCategory(categories));
    } else {
      // Ajouter une nouvelle catégorie
      const newCategory = {
        id: Date.now(),
        ...formData,
        productsCount: 0,
        children: []
      };
      
      if (formData.parentId) {
        // Ajouter comme sous-catégorie
        const addToParent = (cats) => {
          return cats.map(cat => {
            if (cat.id === formData.parentId) {
              return { ...cat, children: [...cat.children, newCategory] };
            }
            if (cat.children) {
              return { ...cat, children: addToParent(cat.children) };
            }
            return cat;
          });
        };
        setCategories(addToParent(categories));
      } else {
        // Ajouter comme catégorie principale
        setCategories([...categories, newCategory]);
      }
    }
    handleCloseDialog();
  };

  const handleDeleteCategory = (categoryId) => {
    const deleteFromCategories = (cats) => {
      return cats.filter(cat => {
        if (cat.id === categoryId) return false;
        if (cat.children) {
          cat.children = deleteFromCategories(cat.children);
        }
        return true;
      });
    };
    setCategories(deleteFromCategories(categories));
    setMenuAnchor(null);
  };

  const handleToggleCategoryStatus = (categoryId) => {
    const toggleStatus = (cats) => {
      return cats.map(cat => {
        if (cat.id === categoryId) {
          return { ...cat, isActive: !cat.isActive };
        }
        if (cat.children) {
          return { ...cat, children: toggleStatus(cat.children) };
        }
        return cat;
      });
    };
    setCategories(toggleStatus(categories));
    setMenuAnchor(null);
  };

  const CategoryCard = ({ category, level = 0 }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{ marginLeft: level * 20 }}
    >
      <Card
        sx={{
          mb: 2,
          borderRadius: 3,
          border: category.isActive ? 'none' : '2px dashed',
          borderColor: 'error.main',
          opacity: category.isActive ? 1 : 0.6
        }}
      >
        <Box sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexGrow: 1 }}>
              {level > 0 && <DragIcon color="action" />}
              <Avatar
                sx={{
                  bgcolor: category.isActive ? 'primary.main' : 'grey.400',
                  width: 50,
                  height: 50
                }}
              >
                <CategoryIcon />
              </Avatar>
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="h6" fontWeight="bold">
                  {category?.name || 'Nom non disponible'}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  {category?.description || 'Description non disponible'}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                  <Chip
                    label={`${category?.productsCount || 0} produit${(category?.productsCount || 0) > 1 ? 's' : ''}`}
                    size="small"
                    color="info"
                    variant="outlined"
                  />
                  <Chip
                    label={category?.isActive ? 'Active' : 'Inactive'}
                    size="small"
                    color={category?.isActive ? 'success' : 'error'}
                    icon={category?.isActive ? <VisibilityIcon /> : <VisibilityOffIcon />}
                  />
                  {level > 0 && (
                    <Chip
                      label="Sous-catégorie"
                      size="small"
                      variant="outlined"
                    />
                  )}
                </Box>
              </Box>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Tooltip title="Modifier">
                <IconButton
                  color="primary"
                  onClick={() => handleOpenDialog(category)}
                >
                  <EditIcon />
                </IconButton>
              </Tooltip>
              <Tooltip title="Ajouter sous-catégorie">
                <IconButton
                  color="secondary"
                  onClick={() => handleOpenDialog(null, category.id)}
                >
                  <AddIcon />
                </IconButton>
              </Tooltip>
              <IconButton
                onClick={(e) => {
                  setMenuAnchor(e.currentTarget);
                  setSelectedCategory(category);
                }}
              >
                <MoreVertIcon />
              </IconButton>
            </Box>
          </Box>
        </Box>
        
        {category.children && category.children.length > 0 && (
          <Accordion sx={{ boxShadow: 'none', '&:before': { display: 'none' } }}>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <Typography variant="body2" color="text.secondary">
                {category.children.length} sous-catégorie{category.children.length > 1 ? 's' : ''}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              {category.children.map((child) => (
                <CategoryCard key={child.id} category={child} level={level + 1} />
              ))}
            </AccordionDetails>
          </Accordion>
        )}
      </Card>
    </motion.div>
  );

  if (loading) {
    return (
      <AdminLayout>
        <Container maxWidth="xl" sx={{ py: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <Typography>Chargement des catégories...</Typography>
          </Box>
        </Container>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <Container maxWidth="xl" sx={{ py: 4 }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant={isMobile ? 'h4' : 'h3'} fontWeight="bold" gutterBottom>
              🏷️ Gestion des Catégories
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              {categories.length} catégorie{categories.length > 1 ? 's' : ''} principale{categories.length > 1 ? 's' : ''}
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
            sx={{
              borderRadius: 2,
              background: 'linear-gradient(45deg, #e91e63 30%, #ad1457 90%)',
              '&:hover': {
                background: 'linear-gradient(45deg, #c2185b 30%, #880e4f 90%)',
              }
            }}
          >
            Nouvelle Catégorie
          </Button>
        </Box>
      </motion.div>

      {/* Categories List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Grid container spacing={3}>
          <Grid item xs={12}>
            {Array.isArray(categories) && categories.length > 0 ? (
              categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))
            ) : (
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography variant="body1" color="text.secondary">
                  Aucune catégorie trouvée
                </Typography>
              </Box>
            )}
          </Grid>
        </Grid>
      </motion.div>

      {/* Dialog pour créer/modifier une catégorie */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CategoryIcon />
            {editingCategory ? 'Modifier la catégorie' : 'Nouvelle catégorie'}
          </Box>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Nom de la catégorie"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                multiline
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Ordre de tri"
                type="number"
                value={formData.sortOrder}
                onChange={(e) => setFormData({ ...formData, sortOrder: parseInt(e.target.value) || 0 })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.isActive}
                    onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                  />
                }
                label="Catégorie active"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={handleCloseDialog}>Annuler</Button>
          <Button 
            variant="contained" 
            onClick={handleSaveCategory}
            disabled={!formData.name.trim()}
            sx={{ 
              background: 'linear-gradient(45deg, #e91e63 30%, #ad1457 90%)',
              '&:hover': {
                background: 'linear-gradient(45deg, #c2185b 30%, #880e4f 90%)',
              }
            }}
          >
            Enregistrer
          </Button>
        </DialogActions>
      </Dialog>

      {/* Menu contextuel */}
      <Menu
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={() => setMenuAnchor(null)}
      >
        <MenuItem onClick={() => selectedCategory && handleToggleCategoryStatus(selectedCategory.id)}>
          {selectedCategory?.isActive ? 'Désactiver' : 'Activer'}
        </MenuItem>
        <MenuItem 
          onClick={() => selectedCategory && handleDeleteCategory(selectedCategory.id)} 
          sx={{ color: 'error.main' }}
        >
          Supprimer
        </MenuItem>
      </Menu>
      </Container>
    </AdminLayout>
  );
};

export default AdminCategories;