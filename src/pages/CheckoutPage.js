import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const CheckoutPage = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box textAlign="center">
        <Typography variant="h4" gutterBottom>
          Finaliser la commande
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Page de checkout en cours de développement...
        </Typography>
      </Box>
    </Container>
  );
};

export default CheckoutPage;