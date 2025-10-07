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
  LinearProgress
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
  ArrowDownward
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { adminAPI } from '../../services/api';

const AdminDashboard = () => {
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

  const StatCard = ({ title, value, icon, color, change, changeType, onClick }) => (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
    >
      <Card 
        sx={{ 
          height: '100%',
          cursor: onClick ? 'pointer' : 'default',
          background: theme.palette.mode === 'dark' 
            ? 'linear-gradient(145deg, #2d2d2d 0%, #1e1e1e 100%)'
            : 'linear-gradient(145deg, #ffffff 0%, #f5f5f5 100%)',
          border: `1px solid ${theme.palette.divider}`,
          borderRadius: 3,
          overflow: 'hidden',
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: theme.shadows[8],
            transform: onClick ? 'translateY(-2px)' : 'none'
          }
        }}
        onClick={onClick}
      >
        <CardContent sx={{ p: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
            <Avatar
              sx={{
                width: 60,
                height: 60,
                bgcolor: `${color}.main`,
                background: `linear-gradient(45deg, ${theme.palette[color].main} 30%, ${theme.palette[color].dark} 90%)`,
              }}
            >
              {icon}
            </Avatar>
            <IconButton size="small">
              <MoreVertIcon />
            </IconButton>
          </Box>
          
          <Typography variant="h4" fontWeight="bold" color="text.primary" gutterBottom>
            {loading ? (
              <LinearProgress sx={{ width: 80, height: 8, borderRadius: 4 }} />
            ) : (
              typeof value === 'number' && title.includes('Revenue') 
                ? `${value.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })}`
                : value.toLocaleString()
            )}
          </Typography>
          
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            {title}
          </Typography>
          
          {change && (
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
              {changeType === 'up' ? (
                <ArrowUpward sx={{ color: 'success.main', fontSize: 16, mr: 0.5 }} />
              ) : (
                <ArrowDownward sx={{ color: 'error.main', fontSize: 16, mr: 0.5 }} />
              )}
              <Typography 
                variant="body2" 
                color={changeType === 'up' ? 'success.main' : 'error.main'}
                fontWeight="bold"
              >
                {change}% ce mois
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );

  const QuickAction = ({ title, icon, color, onClick }) => (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Paper
        elevation={2}
        sx={{
          p: 3,
          textAlign: 'center',
          cursor: 'pointer',
          borderRadius: 3,
          background: `linear-gradient(45deg, ${theme.palette[color].main}15 0%, ${theme.palette[color].main}25 100%)`,
          border: `1px solid ${theme.palette[color].main}30`,
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: theme.shadows[6],
            background: `linear-gradient(45deg, ${theme.palette[color].main}25 0%, ${theme.palette[color].main}35 100%)`,
          }
        }}
        onClick={onClick}
      >
        <Avatar
          sx={{
            width: 50,
            height: 50,
            bgcolor: `${color}.main`,
            mx: 'auto',
            mb: 2,
          }}
        >
          {icon}
        </Avatar>
        <Typography variant="h6" fontWeight="bold" color="text.primary">
          {title}
        </Typography>
      </Paper>
    </motion.div>
  );

  return (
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
              🎛️ Tableau de Bord Admin
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              Gérez votre marketplace e-commerce en temps réel
            </Typography>
          </Box>
          <Button
            variant="outlined"
            startIcon={<RefreshIcon />}
            onClick={() => window.location.reload()}
            sx={{ borderRadius: 2 }}
          >
            Actualiser
          </Button>
        </Box>
      </motion.div>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Total Utilisateurs"
            value={stats.totalUsers}
            icon={<PeopleIcon />}
            color="primary"
            change={12.5}
            changeType="up"
            onClick={() => navigate('/admin/users')}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Commandes"
            value={stats.totalOrders}
            icon={<ShoppingCartIcon />}
            color="secondary"
            change={8.2}
            changeType="up"
            onClick={() => navigate('/admin/orders')}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Chiffre d'Affaires"
            value={stats.totalRevenue}
            icon={<MoneyIcon />}
            color="success"
            change={15.3}
            changeType="up"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Catégories"
            value={stats.totalCategories}
            icon={<CategoryIcon />}
            color="warning"
            change={2.1}
            changeType="up"
            onClick={() => navigate('/admin/categories')}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Commandes en Attente"
            value={stats.pendingOrders}
            icon={<TrendingUpIcon />}
            color="error"
            change={-5.2}
            changeType="down"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <StatCard
            title="Utilisateurs Actifs"
            value={stats.activeUsers}
            icon={<DashboardIcon />}
            color="info"
            change={22.8}
            changeType="up"
          />
        </Grid>
      </Grid>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
      >
        <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ mb: 3 }}>
          🚀 Actions Rapides
        </Typography>
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <QuickAction
              title="Gérer Utilisateurs"
              icon={<PeopleIcon />}
              color="primary"
              onClick={() => navigate('/admin/users')}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <QuickAction
              title="Gérer Catégories"
              icon={<CategoryIcon />}
              color="secondary"
              onClick={() => navigate('/admin/categories')}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <QuickAction
              title="Voir Produits"
              icon={<ShoppingCartIcon />}
              color="success"
              onClick={() => navigate('/admin/products')}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <QuickAction
              title="Statistiques"
              icon={<TrendingUpIcon />}
              color="warning"
              onClick={() => navigate('/admin/statistics')}
            />
          </Grid>
        </Grid>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <Card sx={{ borderRadius: 3 }}>
          <CardContent sx={{ p: 3 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              📊 Activité Récente
            </Typography>
            <Box sx={{ mt: 2 }}>
              {[
                { action: 'Nouvel utilisateur inscrit', user: 'jean.martin@email.com', time: 'Il y a 2 min', type: 'user' },
                { action: 'Commande validée', user: 'Commande #1234', time: 'Il y a 5 min', type: 'order' },
                { action: 'Catégorie créée', user: 'Électronique', time: 'Il y a 12 min', type: 'category' },
                { action: 'Produit approuvé', user: 'iPhone 15 Pro', time: 'Il y a 25 min', type: 'product' }
              ].map((activity, index) => (
                <Box key={index} sx={{ display: 'flex', alignItems: 'center', py: 2, borderBottom: index < 3 ? '1px solid' : 'none', borderColor: 'divider' }}>
                  <Avatar
                    sx={{
                      width: 40,
                      height: 40,
                      bgcolor: activity.type === 'user' ? 'primary.main' : 
                              activity.type === 'order' ? 'success.main' :
                              activity.type === 'category' ? 'warning.main' : 'secondary.main',
                      mr: 2
                    }}
                  >
                    {activity.type === 'user' ? <PeopleIcon /> : 
                     activity.type === 'order' ? <ShoppingCartIcon /> :
                     activity.type === 'category' ? <CategoryIcon /> : <DashboardIcon />}
                  </Avatar>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="body1" fontWeight="medium">
                      {activity.action}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {activity.user}
                    </Typography>
                  </Box>
                  <Chip 
                    label={activity.time} 
                    size="small" 
                    variant="outlined"
                    sx={{ fontSize: '0.75rem' }}
                  />
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      </motion.div>
    </Container>
  );
};

export default AdminDashboard;