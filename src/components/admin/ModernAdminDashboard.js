import React, { useState, useEffect } from 'react';
import { 
  Container, 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Box,
  Avatar,
  IconButton,
  useTheme,
  useMediaQuery,
  Paper,
  Button,
  Chip,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  ShoppingCart as ShoppingCartIcon,
  TrendingUp as TrendingUpIcon,
  Category as CategoryIcon,
  AttachMoney as MoneyIcon,
  Refresh as RefreshIcon,
  MoreVert as MoreVertIcon,
  ArrowUpward,
  ArrowDownward,
  Notifications as NotificationsIcon,
  Group as GroupIcon,
  Assignment as AssignmentIcon,
  Error as ErrorIcon
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import AdminLayout from './AdminLayout';
import AreaChart from './charts/AreaChart';
import BarChart from './charts/BarChart';
import { adminAPI } from '../../services/api';

const ModernAdminDashboard = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalOrders: 0,
    totalRevenue: 0,
    totalCategories: 0,
    pendingOrders: 0,
    activeUsers: 0
  });
  const [loading, setLoading] = useState(true);

  // Récupération des statistiques depuis l'API
  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const response = await adminAPI.getStatistics();
        const statsData = response.data;
        setStats(statsData);
        setLoading(false);
      } catch (error) {
        console.error('Erreur lors de la récupération des statistiques:', error);
        // En cas d'erreur API, on utilise des données de démonstration
        setStats({
          totalUsers: 1247,
          totalOrders: 856,
          totalRevenue: 45680.50,
          totalCategories: 24,
          pendingOrders: 32,
          activeUsers: 189
        });
        setLoading(false);
      }
    };
    
    fetchStats();
  }, []);

  // Données pour le graphique des ventes
  const salesData = {
    labels: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'],
    datasets: [
      {
        label: 'Ventes',
        data: [12000, 19000, 15000, 25000, 22000, 30000, 28000, 35000, 32000, 40000, 38000, 45000],
        borderColor: '#3b82f6',
        backgroundColor: '#3b82f620'
      },
      {
        label: 'Commandes',
        data: [65, 85, 78, 95, 88, 105, 98, 120, 115, 135, 128, 150],
        borderColor: '#10b981',
        backgroundColor: '#10b98120'
      }
    ]
  };

  // Données pour le graphique des top produits
  const topProductsData = {
    labels: ['Smartphone Premium', 'Casque Audio', 'Montre Connectée', 'Tablette Pro', 'Écouteurs'],
    datasets: [
      {
        data: [2850, 2200, 1800, 1600, 1400],
        backgroundColor: [
          '#3b82f6',
          '#10b981',
          '#f59e0b',
          '#ef4444',
          '#8b5cf6'
        ]
      }
    ]
  };

  const MetricCard = ({ title, value, change, changeType, icon, color, onClick }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -2 }}
    >
      <Card 
        sx={{ 
          height: '100%',
          cursor: onClick ? 'pointer' : 'default',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          borderRadius: 3,
          overflow: 'hidden',
          transition: 'all 0.3s ease',
          position: 'relative',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: theme.shadows[12]
          }
        }}
        onClick={onClick}
      >
        <CardContent sx={{ p: 3, position: 'relative', zIndex: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Avatar
              sx={{
                width: 50,
                height: 50,
                bgcolor: 'rgba(255,255,255,0.2)',
                color: 'white'
              }}
            >
              {icon}
            </Avatar>
            <IconButton size="small" sx={{ color: 'rgba(255,255,255,0.8)' }}>
              <MoreVertIcon />
            </IconButton>
          </Box>
          
          <Typography variant="h4" sx={{ fontWeight: 700, mb: 1, color: 'white' }}>
            {typeof value === 'number' && value > 1000 ? 
              value.toLocaleString() : 
              value
            }
          </Typography>
          
          <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.9)', mb: 2 }}>
            {title}
          </Typography>
          
          {change && (
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              {changeType === 'up' ? (
                <ArrowUpward sx={{ fontSize: 16, color: '#4ade80', mr: 0.5 }} />
              ) : (
                <ArrowDownward sx={{ fontSize: 16, color: '#f87171', mr: 0.5 }} />
              )}
              <Typography variant="caption" sx={{ 
                color: changeType === 'up' ? '#4ade80' : '#f87171',
                fontWeight: 600
              }}>
                {change}% ce mois
              </Typography>
            </Box>
          )}
        </CardContent>
        
        {/* Effet de background décoratif */}
        <Box
          sx={{
            position: 'absolute',
            top: -50,
            right: -50,
            width: 100,
            height: 100,
            borderRadius: '50%',
            bgcolor: 'rgba(255,255,255,0.1)',
            zIndex: 1
          }}
        />
      </Card>
    </motion.div>
  );

  const topSellingProducts = [
    {
      id: 1,
      name: 'Smartphone Premium',
      category: 'Électronique',
      sales: 2850,
      revenue: 285000,
      status: 'active',
      color: '#3b82f6'
    },
    {
      id: 2,
      name: 'Casque Audio Sans Fil',
      category: 'Audio',
      sales: 2200,
      revenue: 220000,
      status: 'active',
      color: '#10b981'
    },
    {
      id: 3,
      name: 'Montre Connectée',
      category: 'Accessoires',
      sales: 1800,
      revenue: 180000,
      status: 'active',
      color: '#f59e0b'
    },
    {
      id: 4,
      name: 'Tablette Pro',
      category: 'Électronique',
      sales: 1600,
      revenue: 160000,
      status: 'active',
      color: '#ef4444'
    }
  ];

  const recentActivities = [
    {
      id: 1,
      type: 'order',
      message: 'Nouvelle commande reçue',
      time: '2 min',
      icon: <ShoppingCartIcon />,
      color: '#3b82f6'
    },
    {
      id: 2,
      type: 'user',
      message: 'Nouvel utilisateur inscrit',
      time: '5 min',
      icon: <GroupIcon />,
      color: '#10b981'
    },
    {
      id: 3,
      type: 'product',
      message: 'Produit en rupture de stock',
      time: '10 min',
      icon: <ErrorIcon />,
      color: '#ef4444'
    },
    {
      id: 4,
      type: 'system',
      message: 'Sauvegarde système terminée',
      time: '15 min',
      icon: <AssignmentIcon />,
      color: '#8b5cf6'
    }
  ];

  return (
    <AdminLayout>
      <Container maxWidth="xl" sx={{ py: 4 }}>
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography variant={isMobile ? "h5" : "h4"} sx={{ fontWeight: 700, color: theme.palette.text.primary, mb: 1 }}>
            Dashboard
          </Typography>
          <Typography variant="body1" sx={{ color: theme.palette.text.secondary }}>
            Vue d'ensemble de votre marketplace
          </Typography>
        </Box>

      {/* Métriques principales */}
      <Grid container spacing={isMobile ? 2 : 3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard
            title="Total Utilisateurs"
            value={stats.totalUsers}
            change={8.5}
            changeType="up"
            icon={<PeopleIcon />}
            color="#3b82f6"
            onClick={() => navigate('/admin/users')}
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard
            title="Commandes"
            value={stats.totalOrders}
            change={12.3}
            changeType="up"
            icon={<ShoppingCartIcon />}
            color="#10b981"
            onClick={() => navigate('/admin/orders')}
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard
            title="Revenus"
            value={`€${stats.totalRevenue?.toLocaleString()}`}
            change={15.7}
            changeType="up"
            icon={<MoneyIcon />}
            color="#f59e0b"
          />
        </Grid>
        <Grid item xs={12} sm={6} lg={3}>
          <MetricCard
            title="Catégories"
            value={stats.totalCategories}
            change={5.2}
            changeType="up"
            icon={<CategoryIcon />}
            color="#8b5cf6"
            onClick={() => navigate('/admin/categories')}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Graphique des ventes */}
        <Grid item xs={12} lg={8}>
          <Card sx={{ height: 400, borderRadius: 3 }}>
            <CardContent sx={{ p: 3, height: '100%' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" sx={{ fontWeight: 600 }}>
                  Résumé des Ventes
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Chip label="Mensuel" size="small" color="primary" />
                  <Chip label="Annuel" size="small" variant="outlined" />
                </Box>
              </Box>
              <AreaChart data={salesData} height={280} />
            </CardContent>
          </Card>
        </Grid>

        {/* Activité récente */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ height: 400, borderRadius: 3 }}>
            <CardContent sx={{ p: 3, height: '100%' }}>
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 3 }}>
                Activité Récente
              </Typography>
              <List sx={{ p: 0, maxHeight: 300, overflow: 'auto' }}>
                {recentActivities.map((activity, index) => (
                  <React.Fragment key={activity.id}>
                    <ListItem sx={{ px: 0 }}>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: activity.color, width: 40, height: 40 }}>
                          {activity.icon}
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={activity.message}
                        secondary={`Il y a ${activity.time}`}
                        primaryTypographyProps={{ variant: 'body2', fontWeight: 500 }}
                        secondaryTypographyProps={{ variant: 'caption' }}
                      />
                    </ListItem>
                    {index < recentActivities.length - 1 && <Divider variant="inset" component="li" />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Top produits */}
        <Grid item xs={12}>
          <Card sx={{ borderRadius: 3 }}>
            <CardContent sx={{ p: isMobile ? 2 : 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
                <Typography variant={isMobile ? "subtitle1" : "h6"} sx={{ fontWeight: 600 }}>
                  Produits les Plus Vendus
                </Typography>
                <Button variant="outlined" size="small">
                  Voir Tout
                </Button>
              </Box>
              
              <TableContainer sx={{ overflowX: 'auto' }}>
                <Table size={isMobile ? "small" : "medium"}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Produit</TableCell>
                      {!isMobile && <TableCell>Catégorie</TableCell>}
                      <TableCell align="center">Ventes</TableCell>
                      {!isMobile && <TableCell align="center">Revenus</TableCell>}
                      <TableCell align="center">Status</TableCell>
                      {!isMobile && <TableCell align="center">Performance</TableCell>}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {topSellingProducts.map((product, index) => (
                      <TableRow key={product.id} sx={{ '&:hover': { bgcolor: theme.palette.action.hover } }}>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Avatar 
                              sx={{ bgcolor: product.color, mr: 2, width: isMobile ? 32 : 40, height: isMobile ? 32 : 40 }}
                            >
                              {product.name.charAt(0)}
                            </Avatar>
                            <Box>
                              <Typography variant={isMobile ? "caption" : "body2"} sx={{ fontWeight: 500 }}>
                                {isMobile ? product.name.split(' ').slice(0, 2).join(' ') : product.name}
                              </Typography>
                              {isMobile && (
                                <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block' }}>
                                  {product.category}
                                </Typography>
                              )}
                            </Box>
                          </Box>
                        </TableCell>
                        {!isMobile && (
                          <TableCell>
                            <Chip label={product.category} size="small" variant="outlined" />
                          </TableCell>
                        )}
                        <TableCell align="center">
                          <Typography variant={isMobile ? "caption" : "body2"} sx={{ fontWeight: 600 }}>
                            {product.sales.toLocaleString()}
                          </Typography>
                        </TableCell>
                        {!isMobile && (
                          <TableCell align="center">
                            <Typography variant="body2" sx={{ color: '#10b981', fontWeight: 600 }}>
                              €{product.revenue.toLocaleString()}
                            </Typography>
                          </TableCell>
                        )}
                        <TableCell align="center">
                          <Chip 
                            label="Actif" 
                            size="small" 
                            color="success"
                            sx={{ fontWeight: 500, fontSize: isMobile ? '10px' : '12px' }}
                          />
                        </TableCell>
                        {!isMobile && (
                          <TableCell align="center">
                            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <LinearProgress 
                                variant="determinate" 
                                value={(product.sales / 3000) * 100}
                                sx={{ 
                                  width: 60, 
                                  height: 6, 
                                  borderRadius: 3,
                                  bgcolor: `${product.color}20`,
                                  '& .MuiLinearProgress-bar': {
                                    bgcolor: product.color,
                                    borderRadius: 3
                                  }
                                }}
                              />
                              <Typography variant="caption" sx={{ ml: 1, fontWeight: 500 }}>
                                {Math.round((product.sales / 3000) * 100)}%
                              </Typography>
                            </Box>
                          </TableCell>
                        )}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      </Container>
    </AdminLayout>
  );
};

export default ModernAdminDashboard;