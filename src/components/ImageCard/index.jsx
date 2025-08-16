import React from 'react';

const Index = ({ image, onClick }) => {
    return (
        <div 
            style={{ 
                marginBottom: '10px',
                cursor: 'pointer',
                transition: 'transform 0.2s',
                ':hover': {
                    transform: 'scale(1.02)'
                }
            }}
            onClick={() => onClick && onClick(image)}
        >
            <img
                src={image.path}
                alt=""
                style={{
                    width: '100%',
                    borderRadius: '8px',
                    display: 'block'
                }}
            />
        </div>
    );
};

export default Index;