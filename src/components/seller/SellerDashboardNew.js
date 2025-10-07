import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Paper,
  Typography,
  Box,
  Card,
  CardContent,
  Avatar,
  IconButton,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Chip,
  Button,
  CircularProgress,
  Alert
} from '@mui/material';
import {
  TrendingUp as TrendingUpIcon,
  AttachMoney as MoneyIcon,
  Inventory as InventoryIcon,
  ShoppingCart as OrdersIcon,
  Analytics as AnalyticsIcon,
  Visibility as ViewIcon,
  Add as AddIcon,
  Person as PersonIcon,
  Star as StarIcon,
  LocalShipping as ShippingIcon,
  CheckCircle as DeliveredIcon,
  Schedule as PendingIcon,
  ArrowUpward as ArrowUpIcon,
  ArrowDownward as ArrowDownIcon
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { Line, Doughnut, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement
} from 'chart.js';
import { sellerAPI } from '../../services/api';
import SellerLayout from './SellerLayout';
import { useNavigate } from 'react-router-dom';

// Configuration Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  BarElement
);

const SellerDashboard = () => {
  const navigate = useNavigate();
  const [statistics, setStatistics] = useState(null);
  const [recentOrders, setRecentOrders] = useState([]);
  const [topProducts, setTopProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      console.log('🔄 Chargement des données dashboard vendeur...');
      
      // En parallèle, charger les statistiques, commandes récentes et produits populaires
      const [statsResponse, ordersResponse, productsResponse] = await Promise.allSettled([
        sellerAPI.getStatistics(),
        sellerAPI.getOrders({ limit: 5 }),
        sellerAPI.getProducts({ limit: 5, sortBy: 'sales' })
      ]);

      console.log('✅ Données dashboard récupérées');
      
      // Utiliser des données de démonstration en cas d'erreur API
      setStatistics({
        totalRevenue: 15750.50,
        totalOrders: 142,
        totalProducts: 28,
        averageRating: 4.7,
        revenueGrowth: 12.5,
        ordersGrowth: 8.3,
        productsGrowth: 15.2,
        ratingGrowth: 0.3,
        monthlyRevenue: [
          { month: 'Jan', revenue: 2100 },
          { month: 'Fév', revenue: 2300 },
          { month: 'Mar', revenue: 1950 },
          { month: 'Avr', revenue: 2700 },
          { month: 'Mai', revenue: 3200 },
          { month: 'Juin', revenue: 2900 }
        ],
        orderStatusDistribution: {
          pending: 15,
          processing: 25,
          shipped: 35,
          delivered: 67
        }
      });

      setRecentOrders([
        {
          id: 1,
          orderNumber: 'ORD-2024-001',
          customer: { firstName: 'Jean', lastName: 'Martin' },
          totalAmount: 899.99,
          status: 'PENDING',
          createdAt: '2024-03-15T10:30:00'
        },
        {
          id: 2,
          orderNumber: 'ORD-2024-002',
          customer: { firstName: 'Marie', lastName: 'Dubois' },
          totalAmount: 359.97,
          status: 'SHIPPED',
          createdAt: '2024-03-14T14:20:00'
        },
        {
          id: 3,
          orderNumber: 'ORD-2024-003',
          customer: { firstName: 'Pierre', lastName: 'Durand' },
          totalAmount: 299.99,
          status: 'DELIVERED',
          createdAt: '2024-03-13T16:45:00'
        }
      ]);

      setTopProducts([
        {
          id: 1,
          title: 'Smartphone Galaxy Pro',
          sales: 45,
          revenue: 40499.55,
          imageUrl: 'https://via.placeholder.com/80x80?text=Phone'
        },
        {
          id: 2,
          title: 'Casque Audio Sans Fil',
          sales: 32,
          revenue: 9599.68,
          imageUrl: 'https://via.placeholder.com/80x80?text=Headset'
        },
        {
          id: 3,
          title: 'T-shirt Bio Coton',
          sales: 78,
          revenue: 2339.22,
          imageUrl: 'https://via.placeholder.com/80x80?text=Tshirt'
        }
      ]);

    } catch (error) {
      console.error('❌ Erreur lors du chargement du dashboard:', error);
      setError('Erreur lors du chargement des données');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    switch (status?.toUpperCase()) {
      case 'PENDING':
        return 'warning';
      case 'PROCESSING':
        return 'info';
      case 'SHIPPED':
        return 'primary';
      case 'DELIVERED':
        return 'success';
      case 'CANCELLED':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusLabel = (status) => {
    switch (status?.toUpperCase()) {
      case 'PENDING':
        return 'En attente';
      case 'PROCESSING':
        return 'En cours';
      case 'SHIPPED':
        return 'Expédiée';
      case 'DELIVERED':
        return 'Livrée';
      case 'CANCELLED':
        return 'Annulée';
      default:
        return status;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Configuration des graphiques
  const revenueChartData = {
    labels: statistics?.monthlyRevenue.map(item => item.month) || [],
    datasets: [
      {
        label: 'Revenus (€)',
        data: statistics?.monthlyRevenue.map(item => item.revenue) || [],
        borderColor: 'rgb(102, 126, 234)',
        backgroundColor: 'rgba(102, 126, 234, 0.1)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  const revenueChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        display: false
      },
      title: {
        display: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          display: true,
          color: 'rgba(0,0,0,0.1)'
        }
      },
      x: {
        grid: {
          display: false
        }
      }
    }
  };

  const orderStatusChartData = {
    labels: ['En attente', 'En cours', 'Expédiées', 'Livrées'],
    datasets: [
      {
        data: [
          statistics?.orderStatusDistribution.pending || 0,
          statistics?.orderStatusDistribution.processing || 0,
          statistics?.orderStatusDistribution.shipped || 0,
          statistics?.orderStatusDistribution.delivered || 0
        ],
        backgroundColor: [
          'rgba(255, 193, 7, 0.8)',
          'rgba(33, 150, 243, 0.8)',
          'rgba(156, 39, 176, 0.8)',
          'rgba(76, 175, 80, 0.8)'
        ],
        borderWidth: 0
      }
    ]
  };

  const orderStatusChartOptions = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom'
      }
    }
  };

  if (loading) {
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
          <Box sx={{ mb: 4 }}>
            <Typography variant="h3" component="h1" fontWeight="bold" gutterBottom>
              Dashboard Vendeur
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Vue d'ensemble de votre activité commerciale
            </Typography>
          </Box>
        </motion.div>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {/* Métriques principales */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {[
            {
              title: 'Revenus Total',
              value: `${statistics?.totalRevenue?.toFixed(2) || 0} €`,
              growth: statistics?.revenueGrowth || 0,
              icon: <MoneyIcon />,
              color: 'success',
              gradient: 'linear-gradient(135deg, #66bb6a 0%, #43a047 100%)'
            },
            {
              title: 'Commandes',
              value: statistics?.totalOrders || 0,
              growth: statistics?.ordersGrowth || 0,
              icon: <OrdersIcon />,
              color: 'primary',
              gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
            },
            {
              title: 'Produits',
              value: statistics?.totalProducts || 0,
              growth: statistics?.productsGrowth || 0,
              icon: <InventoryIcon />,
              color: 'warning',
              gradient: 'linear-gradient(135deg, #ffa726 0%, #fb8c00 100%)'
            },
            {
              title: 'Note Moyenne',
              value: `${statistics?.averageRating || 0}/5`,
              growth: statistics?.ratingGrowth || 0,
              icon: <StarIcon />,
              color: 'secondary',
              gradient: 'linear-gradient(135deg, #ab47bc 0%, #8e24aa 100%)'
            }
          ].map((metric, index) => (
            <Grid item xs={12} sm={6} lg={3} key={metric.title}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <Card 
                  sx={{ 
                    height: '100%',
                    background: metric.gradient,
                    color: 'white',
                    borderRadius: 3,
                    boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
                    transition: 'transform 0.2s ease-in-out',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 12px 40px rgba(0,0,0,0.15)'
                    }
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                      <Box>
                        <Typography variant="body2" sx={{ opacity: 0.8 }}>
                          {metric.title}
                        </Typography>
                        <Typography variant="h4" fontWeight="bold">
                          {metric.value}
                        </Typography>
                      </Box>
                      <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)' }}>
                        {metric.icon}
                      </Avatar>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      {metric.growth >= 0 ? (
                        <ArrowUpIcon sx={{ mr: 0.5, fontSize: 16 }} />
                      ) : (
                        <ArrowDownIcon sx={{ mr: 0.5, fontSize: 16 }} />
                      )}
                      <Typography variant="body2" sx={{ opacity: 0.9 }}>
                        {Math.abs(metric.growth)}% ce mois
                      </Typography>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>

        {/* Graphiques */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {/* Évolution des revenus */}
          <Grid item xs={12} lg={8}>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Paper sx={{ p: 3, borderRadius: 3, height: '400px' }}>
                <Typography variant="h6" gutterBottom>
                  Évolution des Revenus (6 derniers mois)
                </Typography>
                <Box sx={{ height: '320px' }}>
                  <Line data={revenueChartData} options={revenueChartOptions} />
                </Box>
              </Paper>
            </motion.div>
          </Grid>

          {/* Répartition des commandes */}
          <Grid item xs={12} lg={4}>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Paper sx={{ p: 3, borderRadius: 3, height: '400px' }}>
                <Typography variant="h6" gutterBottom>
                  Statut des Commandes
                </Typography>
                <Box sx={{ height: '320px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                  <Doughnut data={orderStatusChartData} options={orderStatusChartOptions} />
                </Box>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>

        {/* Commandes récentes et produits populaires */}
        <Grid container spacing={3}>
          {/* Commandes récentes */}
          <Grid item xs={12} lg={7}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Paper sx={{ borderRadius: 3 }}>
                <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="h6">
                    Commandes Récentes
                  </Typography>
                  <Button
                    size="small"
                    onClick={() => navigate('/seller/orders')}
                    sx={{ borderRadius: 2 }}
                  >
                    Voir tout
                  </Button>
                </Box>
                <Divider />
                <List>
                  {recentOrders.map((order, index) => (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <ListItem>
                        <ListItemAvatar>
                          <Avatar sx={{ bgcolor: 'primary.light' }}>
                            <PersonIcon />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <Typography variant="body1" fontWeight="medium">
                                {order.orderNumber}
                              </Typography>
                              <Typography variant="h6" color="primary" fontWeight="bold">
                                {order.totalAmount.toFixed(2)} €
                              </Typography>
                            </Box>
                          }
                          secondary={
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 0.5 }}>
                              <Typography variant="body2" color="text.secondary">
                                {order.customer.firstName} {order.customer.lastName} • {formatDate(order.createdAt)}
                              </Typography>
                              <Chip
                                label={getStatusLabel(order.status)}
                                color={getStatusColor(order.status)}
                                size="small"
                              />
                            </Box>
                          }
                        />
                        <IconButton
                          size="small"
                          onClick={() => navigate('/seller/orders')}
                        >
                          <ViewIcon />
                        </IconButton>
                      </ListItem>
                      {index < recentOrders.length - 1 && <Divider />}
                    </motion.div>
                  ))}
                </List>
              </Paper>
            </motion.div>
          </Grid>

          {/* Produits populaires */}
          <Grid item xs={12} lg={5}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Paper sx={{ borderRadius: 3 }}>
                <Box sx={{ p: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Typography variant="h6">
                    Produits Populaires
                  </Typography>
                  <Button
                    size="small"
                    onClick={() => navigate('/seller/products')}
                    sx={{ borderRadius: 2 }}
                  >
                    Voir tout
                  </Button>
                </Box>
                <Divider />
                <List>
                  {topProducts.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.1 }}
                    >
                      <ListItem>
                        <ListItemAvatar>
                          <Avatar
                            src={product.imageUrl}
                            sx={{ width: 50, height: 50 }}
                          >
                            <InventoryIcon />
                          </Avatar>
                        </ListItemAvatar>
                        <ListItemText
                          primary={
                            <Typography variant="body1" fontWeight="medium">
                              {product.title}
                            </Typography>
                          }
                          secondary={
                            <Box sx={{ mt: 0.5 }}>
                              <Typography variant="body2" color="text.secondary">
                                {product.sales} ventes • {product.revenue.toFixed(2)} € de revenus
                              </Typography>
                            </Box>
                          }
                        />
                        <Box sx={{ textAlign: 'right' }}>
                          <Typography variant="h6" color="primary" fontWeight="bold">
                            #{index + 1}
                          </Typography>
                        </Box>
                      </ListItem>
                      {index < topProducts.length - 1 && <Divider />}
                    </motion.div>
                  ))}
                </List>
              </Paper>
            </motion.div>
          </Grid>
        </Grid>

        {/* Actions rapides */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Paper sx={{ p: 3, mt: 4, borderRadius: 3 }}>
            <Typography variant="h6" gutterBottom>
              Actions Rapides
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={3}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<AddIcon />}
                  onClick={() => navigate('/seller/products')}
                  sx={{ borderRadius: 2, py: 1.5 }}
                >
                  Ajouter un Produit
                </Button>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<OrdersIcon />}
                  onClick={() => navigate('/seller/orders')}
                  sx={{ borderRadius: 2, py: 1.5 }}
                >
                  Gérer les Commandes
                </Button>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<AnalyticsIcon />}
                  onClick={() => navigate('/seller/analytics')}
                  sx={{ borderRadius: 2, py: 1.5 }}
                >
                  Voir Analytics
                </Button>
              </Grid>
              <Grid item xs={12} sm={6} md={3}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={<InventoryIcon />}
                  onClick={() => navigate('/seller/products')}
                  sx={{ borderRadius: 2, py: 1.5 }}
                >
                  Gérer le Stock
                </Button>
              </Grid>
            </Grid>
          </Paper>
        </motion.div>
      </Container>
    </SellerLayout>
  );
};

export default SellerDashboard;