import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const AdminOrders = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box textAlign="center">
        <Typography variant="h4" gutterBottom>
          Gestion des Commandes
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Interface de gestion des commandes en cours de développement...
        </Typography>
      </Box>
    </Container>
  );
};

export default AdminOrders;