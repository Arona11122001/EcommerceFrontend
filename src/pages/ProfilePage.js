import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const ProfilePage = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box textAlign="center">
        <Typography variant="h4" gutterBottom>
          Mon Profil
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Page de profil utilisateur en cours de développement...
        </Typography>
      </Box>
    </Container>
  );
};

export default ProfilePage;