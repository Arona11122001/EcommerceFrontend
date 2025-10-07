import { useState, useCallback } from 'react';
import { sellerAPI } from '../services/api';

export const useImageUpload = () => {
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState(null);

  const uploadSingleImage = useCallback(async (file) => {
    setUploading(true);
    setError(null);
    setProgress(0);

    try {
      const formData = new FormData();
      formData.append('image', file);

      const response = await sellerAPI.uploadImage(formData, {
        onUploadProgress: (progressEvent) => {
          const progress = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setProgress(progress);
        }
      });

      setProgress(100);
      return response.data;
    } catch (error) {
      console.error('Erreur upload image:', error);
      setError(error.response?.data?.message || 'Erreur lors de l\'upload');
      throw error;
    } finally {
      setUploading(false);
      setProgress(0);
    }
  }, []);

  const uploadMultipleImages = useCallback(async (files, productId = null) => {
    setUploading(true);
    setError(null);
    setProgress(0);

    try {
      const formData = new FormData();
      
      // Ajouter tous les fichiers
      files.forEach((file, index) => {
        formData.append('images', file);
      });

      // Ajouter l'ID du produit si fourni
      if (productId) {
        formData.append('productId', productId);
      }

      const response = await sellerAPI.uploadProductImages(formData, {
        onUploadProgress: (progressEvent) => {
          const progress = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setProgress(progress);
        }
      });

      setProgress(100);
      return response.data;
    } catch (error) {
      console.error('Erreur upload images:', error);
      setError(error.response?.data?.message || 'Erreur lors de l\'upload');
      throw error;
    } finally {
      setUploading(false);
      setProgress(0);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    uploading,
    progress,
    error,
    uploadSingleImage,
    uploadMultipleImages,
    clearError
  };
};

export default useImageUpload;