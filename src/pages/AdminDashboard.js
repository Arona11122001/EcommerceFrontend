import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const AdminDashboard = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box textAlign="center">
        <Typography variant="h4" gutterBottom>
          Tableau de Bord Admin
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Interface administrateur en cours de développement...
        </Typography>
      </Box>
    </Container>
  );
};

export default AdminDashboard;