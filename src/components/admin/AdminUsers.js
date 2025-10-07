import React, { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Chip,
  IconButton,
  Button,
  TextField,
  InputAdornment,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  useTheme,
  useMediaQuery,
  Tooltip,
  Menu,
  TablePagination,
  Alert,
  Snackbar
} from '@mui/material';
import {
  Search as SearchIcon,
  Add as AddIcon,
  Edit as EditIcon,
  MoreVert as MoreVertIcon,
  PersonAdd as PersonAddIcon,
  Block as BlockIcon,
  CheckCircle as CheckCircleIcon,
  Email as EmailIcon
} from '@mui/icons-material';
import { motion } from 'framer-motion';
import AdminLayout from './AdminLayout';
import { adminAPI, authAPI } from '../../services/api';

const AdminUsers = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterRole, setFilterRole] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [menuAnchor, setMenuAnchor] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  // États pour le formulaire
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    role: 'CUSTOMER',
    isActive: true,
    isVerified: false
  });

  // Récupération des données utilisateurs depuis l'API
  useEffect(() => {
    console.log('🔄 AdminUsers useEffect déclenché - Début du chargement des utilisateurs');
    const fetchUsers = async () => {
      setLoading(true);
      try {
        console.log('📡 Appel API adminAPI.getUsers()...');
        const response = await adminAPI.getUsers();
        console.log('✅ Réponse API reçue:', response.data);
        
        // L'API Spring Boot retourne un objet paginé avec les données dans 'content'
        const usersData = Array.isArray(response.data.content) ? response.data.content : [];
        console.log('👥 Données utilisateurs filtrées:', usersData);
        
        const nonAdminUsers = usersData.filter(user => user.role !== 'ADMIN');
        console.log('🚫 Utilisateurs non-admin:', nonAdminUsers);
        
        setUsers(nonAdminUsers);
        setFilteredUsers(nonAdminUsers);
        setLoading(false);
        console.log('✅ État mis à jour - Utilisateurs chargés');
      } catch (error) {
        console.error('❌ Erreur lors de la récupération des utilisateurs:', error);
        // En cas d'erreur API, on utilise des données de démonstration (sans admin)
        const mockUsers = [
          {
            id: 1,
            firstName: 'Jean',
            lastName: 'Martin',
            email: 'jean.martin@email.com',
            role: 'CUSTOMER',
            isActive: true,
            isVerified: true,
            createdAt: '2024-01-15',
            lastLogin: '2024-03-10'
          },
          {
            id: 2,
            firstName: 'Marie',
            lastName: 'Dubois',
            email: 'marie.dubois@email.com',
            role: 'SELLER',
            isActive: true,
            isVerified: true,
            createdAt: '2024-02-20',
            lastLogin: '2024-03-09'
          },
          {
            id: 3,
            firstName: 'Pierre',
            lastName: 'Durand',
            email: 'pierre.durand@email.com',
            role: 'CUSTOMER',
            isActive: false,
            isVerified: false,
            createdAt: '2024-03-01',
            lastLogin: '2024-03-05'
          }
        ];
        setUsers(mockUsers);
        setFilteredUsers(mockUsers);
        setLoading(false);
      }
    };
    
    fetchUsers();
    console.log('🏁 useEffect AdminUsers terminé');
  }, []);

  // Filtrage des utilisateurs
  useEffect(() => {
    // S'assurer que users est un tableau
    const usersArray = Array.isArray(users) ? users : [];
    
    let filtered = usersArray.filter(user => {
      // Filtrer automatiquement les admins
      if (user.role === 'ADMIN') return false;
      
      const matchesSearch = `${user.firstName || ''} ${user.lastName || ''} ${user.email || ''}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesRole = filterRole === 'all' || user.role === filterRole;
      const matchesStatus = filterStatus === 'all' || 
        (filterStatus === 'active' && user.isActive) ||
        (filterStatus === 'inactive' && !user.isActive);
      
      return matchesSearch && matchesRole && matchesStatus;
    });
    
    setFilteredUsers(filtered);
    setPage(0);
  }, [users, searchTerm, filterRole, filterStatus]);

  const handleOpenDialog = (user = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
        isVerified: user.isVerified
      });
    } else {
      setEditingUser(null);
      setFormData({
        firstName: '', lastName: '', email: '', role: 'CUSTOMER', isActive: true, isVerified: false
      });
    }
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingUser(null);
  };

  const handleSaveUser = () => {
    if (editingUser) {
      // Mettre à jour l'utilisateur existant
      setUsers(users.map(user => 
        user.id === editingUser.id 
          ? { ...user, ...formData }
          : user
      ));
    } else {
      // Ajouter un nouvel utilisateur
      const newUser = {
        id: Date.now(),
        ...formData,
        createdAt: new Date().toISOString().split('T')[0],
        lastLogin: null
      };
      setUsers([...users, newUser]);
    }
    handleCloseDialog();
  };

  const handleDeleteUser = (userId) => {
    setUsers(users.filter(user => user.id !== userId));
    setMenuAnchor(null);
  };

  const handleToggleUserStatus = (userId) => {
    setUsers(users.map(user => 
      user.id === userId 
        ? { ...user, isActive: !user.isActive }
        : user
    ));
    setMenuAnchor(null);
  };

  const getRoleColor = (role) => {
    switch (role) {
      case 'SELLER': return 'warning';
      case 'CUSTOMER': return 'primary';
      default: return 'default';
    }
  };

  const getRoleLabel = (role) => {
    switch (role) {
      case 'SELLER': return 'Vendeur';
      case 'CUSTOMER': return 'Client';
      default: return role;
    }
  };

  const UserRow = ({ user, index }) => (
    <motion.tr
      component={TableRow}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      hover
    >
      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Avatar
            sx={{
              bgcolor: getRoleColor(user.role) + '.main',
              width: 40,
              height: 40
            }}
          >
            {user.firstName[0]}{user.lastName[0]}
          </Avatar>
          <Box>
            <Typography variant="subtitle2" fontWeight="bold">
              {user.firstName} {user.lastName}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              ID: {user.id}
            </Typography>
          </Box>
        </Box>
      </TableCell>
      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <EmailIcon fontSize="small" color="action" />
          <Typography variant="body2">{user.email}</Typography>
        </Box>
      </TableCell>
      <TableCell>
        <Chip
          label={getRoleLabel(user.role)}
          color={getRoleColor(user.role)}
          size="small"
          variant="outlined"
        />
      </TableCell>
      <TableCell>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Chip
            label={user.isActive ? 'Actif' : 'Inactif'}
            color={user.isActive ? 'success' : 'error'}
            size="small"
            icon={user.isActive ? <CheckCircleIcon /> : <BlockIcon />}
          />
          {user.isVerified && (
            <Chip
              label="Vérifié"
              color="info"
              size="small"
              variant="outlined"
            />
          )}
        </Box>
      </TableCell>
      <TableCell>
        <Typography variant="body2" color="text.secondary">
          {new Date(user.createdAt).toLocaleDateString('fr-FR')}
        </Typography>
      </TableCell>
      <TableCell>
        <Box sx={{ display: 'flex', gap: 1 }}>
          <Tooltip title="Modifier">
            <IconButton 
              size="small" 
              color="primary"
              onClick={() => handleOpenDialog(user)}
            >
              <EditIcon />
            </IconButton>
          </Tooltip>
          <IconButton
            size="small"
            onClick={(e) => {
              setMenuAnchor(e.currentTarget);
              setSelectedUser(user);
            }}
          >
            <MoreVertIcon />
          </IconButton>
        </Box>
      </TableCell>
    </motion.tr>
  );

  if (loading) {
    return (
      <AdminLayout>
        <Container maxWidth="xl" sx={{ py: 4 }}>
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
            <Typography>Chargement des utilisateurs...</Typography>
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
              👥 Gestion des Utilisateurs
            </Typography>
            <Typography variant="subtitle1" color="text.secondary">
              {filteredUsers.length} utilisateur{filteredUsers.length > 1 ? 's' : ''} au total
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => handleOpenDialog()}
            sx={{
              borderRadius: 2,
              background: 'linear-gradient(45deg, #ff6b35 30%, #f7931e 90%)',
              '&:hover': {
                background: 'linear-gradient(45deg, #e55a2b 30%, #e8851a 90%)',
              }
            }}
          >
            Nouvel Utilisateur
          </Button>
        </Box>
      </motion.div>

      {/* Filtres */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <Card sx={{ mb: 3, borderRadius: 3 }}>
          <Box sx={{ p: 3 }}>
            <Grid container spacing={3} alignItems="center">
              <Grid item xs={12} md={4}>
                <TextField
                  fullWidth
                  placeholder="Rechercher un utilisateur..."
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
                  <InputLabel>Rôle</InputLabel>
                  <Select
                    value={filterRole}
                    label="Rôle"
                    onChange={(e) => setFilterRole(e.target.value)}
                    sx={{ borderRadius: 2 }}
                  >
                    <MenuItem value="all">Tous les rôles</MenuItem>
                    <MenuItem value="CUSTOMER">Clients</MenuItem>
                    <MenuItem value="SELLER">Vendeurs</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6} md={4}>
                <FormControl fullWidth>
                  <InputLabel>Statut</InputLabel>
                  <Select
                    value={filterStatus}
                    label="Statut"
                    onChange={(e) => setFilterStatus(e.target.value)}
                    sx={{ borderRadius: 2 }}
                  >
                    <MenuItem value="all">Tous les statuts</MenuItem>
                    <MenuItem value="active">Actifs</MenuItem>
                    <MenuItem value="inactive">Inactifs</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          </Box>
        </Card>
      </motion.div>

      {/* Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <Card sx={{ borderRadius: 3, overflow: 'hidden' }}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ bgcolor: 'background.default' }}>
                  <TableCell sx={{ fontWeight: 'bold' }}>Utilisateur</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Email</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Rôle</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Statut</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Inscription</TableCell>
                  <TableCell sx={{ fontWeight: 'bold' }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {Array.isArray(filteredUsers) ? filteredUsers
                  .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                  .map((user, index) => (
                    <UserRow key={user.id} user={user} index={index} />
                  )) : (
                    <TableRow>
                      <TableCell colSpan={6} align="center">
                        <Typography>Aucun utilisateur trouvé</Typography>
                      </TableCell>
                    </TableRow>
                  )}
              </TableBody>
            </Table>
          </TableContainer>
          <TablePagination
            component="div"
            count={Array.isArray(filteredUsers) ? filteredUsers.length : 0}
            page={page}
            onPageChange={(e, newPage) => setPage(newPage)}
            rowsPerPage={rowsPerPage}
            onRowsPerPageChange={(e) => {
              setRowsPerPage(parseInt(e.target.value, 10));
              setPage(0);
            }}
            labelRowsPerPage="Lignes par page:"
            labelDisplayedRows={({ from, to, count }) => `${from}-${to} sur ${count}`}
          />
        </Card>
      </motion.div>

      {/* Dialog pour créer/modifier un utilisateur */}
      <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <PersonAddIcon />
            {editingUser ? 'Modifier l\'utilisateur' : 'Nouvel utilisateur'}
          </Box>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Prénom"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Nom"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Rôle</InputLabel>
                <Select
                  value={formData.role}
                  label="Rôle"
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                >
                  <MenuItem value="CUSTOMER">Client</MenuItem>
                  <MenuItem value="SELLER">Vendeur</MenuItem>
                  <MenuItem value="ADMIN">Administrateur</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button onClick={handleCloseDialog}>Annuler</Button>
          <Button 
            variant="contained" 
            onClick={handleSaveUser}
            sx={{ 
              background: 'linear-gradient(45deg, #ff6b35 30%, #f7931e 90%)',
              '&:hover': {
                background: 'linear-gradient(45deg, #e55a2b 30%, #e8851a 90%)',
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
        <MenuItem onClick={() => selectedUser && handleToggleUserStatus(selectedUser.id)}>
          {selectedUser?.isActive ? 'Désactiver' : 'Activer'}
        </MenuItem>
        <MenuItem onClick={() => selectedUser && handleDeleteUser(selectedUser.id)} sx={{ color: 'error.main' }}>
          Supprimer
        </MenuItem>
      </Menu>
      </Container>
    </AdminLayout>
  );
};

export default AdminUsers;