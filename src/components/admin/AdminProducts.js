import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const AdminProducts = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box textAlign="center">
        <Typography variant="h4" gutterBottom>
          Gestion des Produits
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Interface de gestion des produits en cours de développement...
        </Typography>
      </Box>
    </Container>
  );
};

export default AdminProducts;