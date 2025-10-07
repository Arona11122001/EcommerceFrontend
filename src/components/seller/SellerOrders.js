import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const SellerOrders = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box textAlign="center">
        <Typography variant="h4" gutterBottom>
          Mes Commandes
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Interface de gestion des commandes vendeur en cours de développement...
        </Typography>
      </Box>
    </Container>
  );
};

export default SellerOrders;