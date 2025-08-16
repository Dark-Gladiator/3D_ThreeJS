import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const ImageContext = createContext();
export const useImages = () => useContext(ImageContext);

export const ImageProvider = ({ children }) => {
  const [images, setImages] = useState([]);

  // Load images on initial mount
  useEffect(() => {
    axios.get('http://localhost:5000/images')
      .then(res => setImages(res.data))
      .catch(err => console.error('Failed to fetch images:', err));
  }, []);

  // Add new image to state (after upload)
  const addImage = (newImage) => {
    setImages(prev => [newImage, ...prev]);
  };

  return (
    <ImageContext.Provider value={{ images, addImage }}>
      {children}
    </ImageContext.Provider>
  );
};