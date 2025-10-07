import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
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
  Avatar,
  FormControl,
  InputLabel,
  Select,
  OutlinedInput,
  InputAdornment,
  Pagination,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Collapse
} from '@mui/material';
import {
  ShoppingCart as OrdersIcon,
  Visibility as ViewIcon,
  Edit as EditIcon,
  Search as SearchIcon,
  FilterList as FilterIcon,
  LocalShipping as ShippingIcon,
  CheckCircle as DeliveredIcon,
  Cancel as CancelledIcon,
  Schedule as PendingIcon,
  ExpandMore as ExpandMoreIcon,
  ExpandLess as ExpandLessIcon,
  Person as PersonIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  LocationOn as LocationIcon
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { sellerAPI } from '../../services/api';
import SellerLayout from './SellerLayout';

const orderStatuses = [
  { value: 'PENDING', label: 'En attente', color: 'warning' },
  { value: 'CONFIRMED', label: 'Confirmée', color: 'info' },
  { value: 'PROCESSING', label: 'En préparation', color: 'primary' },
  { value: 'SHIPPED', label: 'Expédiée', color: 'secondary' },
  { value: 'DELIVERED', label: 'Livrée', color: 'success' },
  { value: 'CANCELLED', label: 'Annulée', color: 'error' }
];

const SellerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [expandedOrders, setExpandedOrders] = useState(new Set());
  
  // États pour les filtres
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const [ordersPerPage] = useState(10);

  // État pour la modification du statut
  const [newStatus, setNewStatus] = useState('');

  useEffect(() => {
    fetchOrders();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [orders, searchTerm, selectedStatus]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      console.log('🔄 Chargement des commandes vendeur...');
      const response = await sellerAPI.getOrders();
      console.log('✅ Commandes vendeur récupérées:', response.data);
      
      const ordersData = Array.isArray(response.data) ? response.data : 
                        (Array.isArray(response.data.content) ? response.data.content : []);
      
      setOrders(ordersData);
    } catch (error) {
      console.error('❌ Erreur lors du chargement des commandes:', error);
      setError('Erreur lors du chargement des commandes');
      
      // Données de démonstration
      const mockOrders = [
        {
          id: 1,
          orderNumber: 'ORD-2024-001',
          customer: {
            id: 1,
            firstName: 'Jean',
            lastName: 'Martin',
            email: 'jean.martin@email.com',
            phone: '+33 6 12 34 56 78'
          },
          items: [
            {
              id: 1,
              product: {
                id: 1,
                title: 'Smartphone Galaxy Pro',
                price: 899.99,
                imageUrl: 'https://via.placeholder.com/100x100?text=Phone'
              },
              quantity: 1,
              price: 899.99
            }
          ],
          status: 'PENDING',
          totalAmount: 899.99,
          shippingAddress: {
            street: '123 Rue de la Paix',
            city: 'Paris',
            postalCode: '75001',
            country: 'France'
          },
          createdAt: '2024-03-15T10:30:00',
          updatedAt: '2024-03-15T10:30:00'
        },
        {
          id: 2,
          orderNumber: 'ORD-2024-002',
          customer: {
            id: 2,
            firstName: 'Marie',
            lastName: 'Dubois',
            email: 'marie.dubois@email.com',
            phone: '+33 6 98 76 54 32'
          },
          items: [
            {
              id: 2,
              product: {
                id: 2,
                title: 'Casque Audio Sans Fil',
                price: 299.99,
                imageUrl: 'https://via.placeholder.com/100x100?text=Headset'
              },
              quantity: 1,
              price: 299.99
            },
            {
              id: 3,
              product: {
                id: 3,
                title: 'T-shirt Bio Coton',
                price: 29.99,
                imageUrl: 'https://via.placeholder.com/100x100?text=Tshirt'
              },
              quantity: 2,
              price: 59.98
            }
          ],
          status: 'SHIPPED',
          totalAmount: 359.97,
          shippingAddress: {
            street: '456 Avenue des Champs',
            city: 'Lyon',
            postalCode: '69000',
            country: 'France'
          },
          createdAt: '2024-03-14T14:20:00',
          updatedAt: '2024-03-16T09:15:00'
        },
        {
          id: 3,
          orderNumber: 'ORD-2024-003',
          customer: {
            id: 3,
            firstName: 'Pierre',
            lastName: 'Durand',
            email: 'pierre.durand@email.com',
            phone: '+33 7 11 22 33 44'
          },
          items: [
            {
              id: 4,
              product: {
                id: 1,
                title: 'Smartphone Galaxy Pro',
                price: 899.99,
                imageUrl: 'https://via.placeholder.com/100x100?text=Phone'
              },
              quantity: 1,
              price: 899.99
            }
          ],
          status: 'DELIVERED',
          totalAmount: 899.99,
          shippingAddress: {
            street: '789 Boulevard Saint-Germain',
            city: 'Marseille',
            postalCode: '13000',
            country: 'France'
          },
          createdAt: '2024-03-10T16:45:00',
          updatedAt: '2024-03-18T11:30:00'
        }
      ];
      setOrders(mockOrders);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...orders];

    // Filtrage par recherche
    if (searchTerm) {
      filtered = filtered.filter(order =>
        order.orderNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customer.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customer.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.customer.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filtrage par statut
    if (selectedStatus && selectedStatus !== 'all') {
      filtered = filtered.filter(order => order.status === selectedStatus);
    }

    setFilteredOrders(filtered);
    setCurrentPage(1);
  };

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setSelectedOrder(null);
    setNewStatus('');
    setError('');
  };

  const handleUpdateStatus = async () => {
    try {
      await sellerAPI.updateOrderStatus(selectedOrder.id, newStatus);
      
      // Mettre à jour localement
      setOrders(prev => prev.map(order => 
        order.id === selectedOrder.id 
          ? { ...order, status: newStatus, updatedAt: new Date().toISOString() }
          : order
      ));
      
      handleCloseDialog();
    } catch (error) {
      setError('Erreur lors de la mise à jour du statut');
      console.error('Error updating order status:', error);
    }
  };

  const toggleOrderExpansion = (orderId) => {
    setExpandedOrders(prev => {
      const newSet = new Set(prev);
      if (newSet.has(orderId)) {
        newSet.delete(orderId);
      } else {
        newSet.add(orderId);
      }
      return newSet;
    });
  };

  const getStatusInfo = (status) => {
    const statusInfo = orderStatuses.find(s => s.value === status);
    return statusInfo || { label: status, color: 'default' };
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'PENDING':
        return <PendingIcon />;
      case 'CONFIRMED':
      case 'PROCESSING':
        return <PendingIcon />;
      case 'SHIPPED':
        return <ShippingIcon />;
      case 'DELIVERED':
        return <DeliveredIcon />;
      case 'CANCELLED':
        return <CancelledIcon />;
      default:
        return <PendingIcon />;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Pagination
  const indexOfLastOrder = currentPage * ordersPerPage;
  const indexOfFirstOrder = indexOfLastOrder - ordersPerPage;
  const currentOrders = filteredOrders.slice(indexOfFirstOrder, indexOfLastOrder);
  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage);

  if (loading && orders.length === 0) {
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
              <OrdersIcon sx={{ fontSize: 40, color: 'primary.main', mr: 1 }} />
              <Box>
                <Typography variant="h4" component="h1" fontWeight="bold">
                  Gestion des Commandes
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {filteredOrders.length} commande{filteredOrders.length > 1 ? 's' : ''} au total
                </Typography>
              </Box>
            </Box>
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
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                placeholder="Rechercher par numéro de commande, client..."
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
            <Grid item xs={12} md={6}>
              <FormControl fullWidth>
                <InputLabel>Statut</InputLabel>
                <Select
                  value={selectedStatus}
                  onChange={(e) => setSelectedStatus(e.target.value)}
                  input={<OutlinedInput label="Statut" />}
                  sx={{ borderRadius: 2 }}
                >
                  <MenuItem value="all">Tous les statuts</MenuItem>
                  {orderStatuses.map((status) => (
                    <MenuItem key={status.value} value={status.value}>
                      {status.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Paper>

        {/* Tableau des commandes */}
        <Paper sx={{ borderRadius: 3, overflow: 'hidden' }}>
          <TableContainer>
            <Table>
              <TableHead sx={{ bgcolor: 'grey.50' }}>
                <TableRow>
                  <TableCell />
                  <TableCell><strong>N° Commande</strong></TableCell>
                  <TableCell><strong>Client</strong></TableCell>
                  <TableCell><strong>Statut</strong></TableCell>
                  <TableCell><strong>Total</strong></TableCell>
                  <TableCell><strong>Date</strong></TableCell>
                  <TableCell><strong>Actions</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {currentOrders.map((order, index) => (
                  <React.Fragment key={order.id}>
                    <motion.tr
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2, delay: index * 0.05 }}
                      component={TableRow}
                      sx={{ '&:hover': { bgcolor: 'grey.50' } }}
                    >
                      <TableCell>
                        <IconButton
                          size="small"
                          onClick={() => toggleOrderExpansion(order.id)}
                        >
                          {expandedOrders.has(order.id) ? <ExpandLessIcon /> : <ExpandMoreIcon />}
                        </IconButton>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight="bold">
                          {order.orderNumber}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Avatar sx={{ width: 32, height: 32, mr: 1, bgcolor: 'primary.light' }}>
                            <PersonIcon fontSize="small" />
                          </Avatar>
                          <Box>
                            <Typography variant="body2" fontWeight="medium">
                              {order.customer.firstName} {order.customer.lastName}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {order.customer.email}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Chip
                          icon={getStatusIcon(order.status)}
                          label={getStatusInfo(order.status).label}
                          color={getStatusInfo(order.status).color}
                          size="small"
                          sx={{ fontWeight: 'medium' }}
                        />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight="bold" color="primary">
                          {order.totalAmount.toFixed(2)} €
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">
                          {formatDate(order.createdAt)}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Button
                          size="small"
                          startIcon={<ViewIcon />}
                          onClick={() => handleViewOrder(order)}
                          sx={{ borderRadius: 2 }}
                        >
                          Détails
                        </Button>
                      </TableCell>
                    </motion.tr>
                    
                    {/* Ligne étendue avec détails */}
                    <TableRow>
                      <TableCell colSpan={7} sx={{ p: 0, border: 'none' }}>
                        <Collapse in={expandedOrders.has(order.id)} timeout="auto" unmountOnExit>
                          <Box sx={{ p: 3, bgcolor: 'grey.25' }}>
                            <Grid container spacing={3}>
                              <Grid item xs={12} md={6}>
                                <Typography variant="subtitle2" gutterBottom>
                                  Articles commandés:
                                </Typography>
                                <List dense>
                                  {order.items.map((item) => (
                                    <ListItem key={item.id} sx={{ pl: 0 }}>
                                      <ListItemAvatar>
                                        <Avatar
                                          src={item.product.imageUrl}
                                          sx={{ width: 40, height: 40 }}
                                        >
                                          <OrdersIcon />
                                        </Avatar>
                                      </ListItemAvatar>
                                      <ListItemText
                                        primary={item.product.title}
                                        secondary={`Quantité: ${item.quantity} × ${item.product.price}€ = ${item.price}€`}
                                      />
                                    </ListItem>
                                  ))}
                                </List>
                              </Grid>
                              <Grid item xs={12} md={6}>
                                <Typography variant="subtitle2" gutterBottom>
                                  Adresse de livraison:
                                </Typography>
                                <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                                  <LocationIcon sx={{ mr: 1, color: 'text.secondary' }} />
                                  <Typography variant="body2">
                                    {order.shippingAddress.street}<br />
                                    {order.shippingAddress.postalCode} {order.shippingAddress.city}<br />
                                    {order.shippingAddress.country}
                                  </Typography>
                                </Box>
                              </Grid>
                            </Grid>
                          </Box>
                        </Collapse>
                      </TableCell>
                    </TableRow>
                  </React.Fragment>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>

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

        {filteredOrders.length === 0 && !loading && (
          <Paper sx={{ p: 6, textAlign: 'center', mt: 4, borderRadius: 3 }}>
            <OrdersIcon sx={{ fontSize: 64, color: 'grey.400', mb: 2 }} />
            <Typography variant="h5" color="text.secondary" gutterBottom>
              Aucune commande trouvée
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {searchTerm || selectedStatus !== 'all' 
                ? 'Aucune commande ne correspond à vos critères de recherche'
                : 'Vous n\'avez pas encore reçu de commandes'
              }
            </Typography>
          </Paper>
        )}

        {/* Dialog de détails de commande */}
        <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
          <DialogTitle>
            <Typography variant="h5" component="div">
              Détails de la commande {selectedOrder?.orderNumber}
            </Typography>
          </DialogTitle>
          <DialogContent>
            {selectedOrder && (
              <Grid container spacing={3} sx={{ mt: 1 }}>
                {/* Informations client */}
                <Grid item xs={12} md={6}>
                  <Card sx={{ p: 2, borderRadius: 2 }}>
                    <Typography variant="h6" gutterBottom>
                      <PersonIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Informations client
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <strong>Nom:</strong> {selectedOrder.customer.firstName} {selectedOrder.customer.lastName}
                    </Typography>
                    <Typography variant="body2" gutterBottom>
                      <EmailIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                      {selectedOrder.customer.email}
                    </Typography>
                    <Typography variant="body2">
                      <PhoneIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                      {selectedOrder.customer.phone}
                    </Typography>
                  </Card>
                </Grid>

                {/* Modification du statut */}
                <Grid item xs={12} md={6}>
                  <Card sx={{ p: 2, borderRadius: 2 }}>
                    <Typography variant="h6" gutterBottom>
                      Modifier le statut
                    </Typography>
                    <FormControl fullWidth>
                      <InputLabel>Nouveau statut</InputLabel>
                      <Select
                        value={newStatus}
                        onChange={(e) => setNewStatus(e.target.value)}
                        input={<OutlinedInput label="Nouveau statut" />}
                      >
                        {orderStatuses.map((status) => (
                          <MenuItem key={status.value} value={status.value}>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              {getStatusIcon(status.value)}
                              <Box sx={{ ml: 1 }}>{status.label}</Box>
                            </Box>
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Card>
                </Grid>

                {/* Articles */}
                <Grid item xs={12}>
                  <Typography variant="h6" gutterBottom>
                    Articles commandés
                  </Typography>
                  <TableContainer component={Paper} sx={{ borderRadius: 2 }}>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Produit</TableCell>
                          <TableCell align="center">Quantité</TableCell>
                          <TableCell align="right">Prix unitaire</TableCell>
                          <TableCell align="right">Total</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {selectedOrder.items.map((item) => (
                          <TableRow key={item.id}>
                            <TableCell>
                              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                <Avatar
                                  src={item.product.imageUrl}
                                  sx={{ width: 40, height: 40, mr: 2 }}
                                >
                                  <OrdersIcon />
                                </Avatar>
                                {item.product.title}
                              </Box>
                            </TableCell>
                            <TableCell align="center">{item.quantity}</TableCell>
                            <TableCell align="right">{item.product.price.toFixed(2)} €</TableCell>
                            <TableCell align="right" sx={{ fontWeight: 'bold' }}>
                              {item.price.toFixed(2)} €
                            </TableCell>
                          </TableRow>
                        ))}
                        <TableRow>
                          <TableCell colSpan={3} align="right" sx={{ fontWeight: 'bold' }}>
                            Total:
                          </TableCell>
                          <TableCell align="right" sx={{ fontWeight: 'bold', fontSize: '1.1rem' }}>
                            {selectedOrder.totalAmount.toFixed(2)} €
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>

                {/* Adresse de livraison */}
                <Grid item xs={12}>
                  <Card sx={{ p: 2, borderRadius: 2 }}>
                    <Typography variant="h6" gutterBottom>
                      <LocationIcon sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Adresse de livraison
                    </Typography>
                    <Typography variant="body2">
                      {selectedOrder.shippingAddress.street}<br />
                      {selectedOrder.shippingAddress.postalCode} {selectedOrder.shippingAddress.city}<br />
                      {selectedOrder.shippingAddress.country}
                    </Typography>
                  </Card>
                </Grid>
              </Grid>
            )}
          </DialogContent>
          <DialogActions sx={{ p: 3 }}>
            <Button onClick={handleCloseDialog} sx={{ borderRadius: 2 }}>
              Fermer
            </Button>
            <Button 
              onClick={handleUpdateStatus} 
              variant="contained"
              disabled={!newStatus || newStatus === selectedOrder?.status}
              sx={{ borderRadius: 2 }}
            >
              Mettre à jour le statut
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </SellerLayout>
  );
};

export default SellerOrders;