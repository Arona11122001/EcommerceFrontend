import React, { useState, useRef } from 'react';
import {
  Box,
  Button,
  IconButton,
  Typography,
  Paper,
  Grid,
  LinearProgress,
  Alert,
  Card,
  CardMedia,
  CardActions,
  Chip
} from '@mui/material';
import {
  CloudUpload as UploadIcon,
  Delete as DeleteIcon,
  Image as ImageIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import { motion, AnimatePresence } from 'framer-motion';

const ImageUpload = ({ 
  images = [], 
  onImagesChange, 
  maxImages = 5, 
  maxSizeMB = 5,
  acceptedFormats = ['image/jpeg', 'image/png', 'image/webp'],
  onUpload = null 
}) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef(null);

  const validateFile = (file) => {
    // Vérifier le format
    if (!acceptedFormats.includes(file.type)) {
      return `Format non supporté. Formats acceptés: ${acceptedFormats.map(f => f.split('/')[1]).join(', ')}`;
    }

    // Vérifier la taille
    const sizeMB = file.size / (1024 * 1024);
    if (sizeMB > maxSizeMB) {
      return `Fichier trop volumineux. Taille maximale: ${maxSizeMB}MB`;
    }

    return null;
  };

  const handleFileSelect = async (event) => {
    const files = Array.from(event.target.files);
    setError('');

    // Vérifier le nombre total d'images
    if (images.length + files.length > maxImages) {
      setError(`Nombre maximum d'images dépassé (${maxImages} max)`);
      return;
    }

    // Valider chaque fichier
    for (let file of files) {
      const validationError = validateFile(file);
      if (validationError) {
        setError(validationError);
        return;
      }
    }

    try {
      setUploading(true);
      setUploadProgress(0);

      const newImages = [];

      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        
        // Créer une preview locale
        const localImage = {
          id: `temp-${Date.now()}-${i}`,
          file: file,
          url: URL.createObjectURL(file),
          isLocal: true,
          name: file.name,
          size: file.size
        };

        newImages.push(localImage);
        setUploadProgress(((i + 1) / files.length) * 100);

        // Si une fonction d'upload est fournie, uploader le fichier
        if (onUpload) {
          try {
            const uploadResponse = await onUpload(file);
            // Remplacer l'image locale par l'image uploadée
            localImage.id = uploadResponse.id || `uploaded-${Date.now()}-${i}`;
            localImage.url = uploadResponse.url || uploadResponse.data?.url || localImage.url;
            localImage.isLocal = false;
            delete localImage.file;
          } catch (uploadError) {
            console.error('Erreur upload:', uploadError);
            // Garder l'image locale en cas d'erreur d'upload
          }
        }
      }

      onImagesChange([...images, ...newImages]);
    } catch (error) {
      console.error('Erreur lors de la sélection des fichiers:', error);
      setError('Erreur lors de la sélection des fichiers');
    } finally {
      setUploading(false);
      setUploadProgress(0);
      // Réinitialiser l'input file
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleRemoveImage = (imageId) => {
    const imageToRemove = images.find(img => img.id === imageId);
    
    // Libérer l'URL locale si c'est une image locale
    if (imageToRemove && imageToRemove.isLocal && imageToRemove.url) {
      URL.revokeObjectURL(imageToRemove.url);
    }

    onImagesChange(images.filter(img => img.id !== imageId));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <Box>
      {/* Zone de drop/upload */}
      <Paper
        sx={{
          p: 3,
          border: '2px dashed',
          borderColor: error ? 'error.main' : 'primary.main',
          borderRadius: 3,
          textAlign: 'center',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
          '&:hover': {
            borderColor: error ? 'error.dark' : 'primary.dark',
            bgcolor: 'action.hover'
          }
        }}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={acceptedFormats.join(',')}
          onChange={handleFileSelect}
          style={{ display: 'none' }}
        />
        
        <UploadIcon sx={{ fontSize: 48, color: 'primary.main', mb: 2 }} />
        
        <Typography variant="h6" gutterBottom>
          Télécharger des images
        </Typography>
        
        <Typography variant="body2" color="text.secondary" paragraph>
          Cliquez pour sélectionner ou glissez-déposez vos images ici
        </Typography>
        
        <Typography variant="caption" color="text.secondary">
          Formats supportés: {acceptedFormats.map(f => f.split('/')[1].toUpperCase()).join(', ')} • 
          Taille max: {maxSizeMB}MB • 
          Maximum: {maxImages} images
        </Typography>

        {uploading && (
          <Box sx={{ mt: 2 }}>
            <LinearProgress 
              variant="determinate" 
              value={uploadProgress} 
              sx={{ mb: 1 }}
            />
            <Typography variant="body2">
              Upload en cours... {Math.round(uploadProgress)}%
            </Typography>
          </Box>
        )}
        
        <Button
          variant="contained"
          startIcon={<UploadIcon />}
          sx={{ mt: 2 }}
          disabled={uploading || images.length >= maxImages}
        >
          {uploading ? 'Upload en cours...' : 'Sélectionner des images'}
        </Button>
      </Paper>

      {/* Messages d'erreur */}
      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {error}
        </Alert>
      )}

      {/* Compteur d'images */}
      {images.length > 0 && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 2 }}>
          {images.length} / {maxImages} images
        </Typography>
      )}

      {/* Grille des images */}
      <AnimatePresence>
        {images.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Grid container spacing={2} sx={{ mt: 2 }}>
              {images.map((image, index) => (
                <Grid item xs={6} sm={4} md={3} key={image.id}>
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.2, delay: index * 0.1 }}
                  >
                    <Card sx={{ position: 'relative', borderRadius: 2 }}>
                      {/* Badge pour image principale */}
                      {index === 0 && (
                        <Chip
                          label="Principal"
                          color="primary"
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 8,
                            left: 8,
                            zIndex: 2
                          }}
                        />
                      )}

                      {/* Badge pour image locale */}
                      {image.isLocal && (
                        <Chip
                          label="Local"
                          color="warning"
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 8,
                            right: 40,
                            zIndex: 2
                          }}
                        />
                      )}

                      {/* Bouton de suppression */}
                      <IconButton
                        size="small"
                        onClick={() => handleRemoveImage(image.id)}
                        sx={{
                          position: 'absolute',
                          top: 4,
                          right: 4,
                          bgcolor: 'error.main',
                          color: 'white',
                          zIndex: 2,
                          '&:hover': {
                            bgcolor: 'error.dark'
                          }
                        }}
                      >
                        <CloseIcon fontSize="small" />
                      </IconButton>

                      {/* Image */}
                      <CardMedia
                        component="img"
                        height="120"
                        image={image.url}
                        alt={image.name || `Image ${index + 1}`}
                        sx={{
                          objectFit: 'cover',
                          filter: image.isLocal ? 'opacity(0.8)' : 'none'
                        }}
                      />

                      {/* Informations de l'image */}
                      <CardActions sx={{ p: 1, flexDirection: 'column', alignItems: 'flex-start' }}>
                        <Typography variant="caption" noWrap sx={{ width: '100%' }}>
                          {image.name || `Image ${index + 1}`}
                        </Typography>
                        {image.size && (
                          <Typography variant="caption" color="text.secondary">
                            {formatFileSize(image.size)}
                          </Typography>
                        )}
                      </CardActions>
                    </Card>
                  </motion.div>
                </Grid>
              ))}
            </Grid>
          </motion.div>
        )}
      </AnimatePresence>
    </Box>
  );
};

export default ImageUpload;