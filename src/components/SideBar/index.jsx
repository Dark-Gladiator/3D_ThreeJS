import React from 'react';
import { useImages } from '../../context';
import ImageCard from '../ImageCard';
import ImageUploader from '../ImageUploader';

const Index = ({ onImageSelect }) => {
  const { images } = useImages();

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      height: '100vh',
      overflowY: 'auto',
      padding: '20px 10px',
      background: '#f0f4f8',
      boxShadow: '2px 0 8px rgba(0,0,0,0.1)',
    }}>
      <ImageUploader />
      <div style={{ marginTop: '20px' }}>
        {images.map((img) => (
          <ImageCard 
            key={img._id} 
            image={img} 
            onClick={(image) => onImageSelect && onImageSelect(image)}
          />
        ))}
      </div>
    </div>
  );
};

export default Index;