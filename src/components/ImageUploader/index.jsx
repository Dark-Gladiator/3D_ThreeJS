import React, { useRef } from 'react';
import axios from 'axios';
import { useImages } from '../../context';

const Index = () => {
    const inputRef = useRef(null);
    const { addImage } = useImages();

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('image', file);

        try {
            const res = await axios.post('http://localhost:5000/upload', formData);
            addImage(res.data.image);
        } catch (err) {
            alert('Upload failed');
        }
    };

    return (
        <>
            <input
                type="file"
                ref={inputRef}
                onChange={handleFileChange}
                accept="image/*"
                style={{ display: 'none' }}
            />
            <button
                onClick={() => inputRef.current.click()}
                style={{
                    backgroundColor: '#007bff',
                    color: '#fff',
                    border: 'none',
                    padding: '10px 16px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    width: '100%',
                    fontWeight: 'bold',
                    fontSize: '14px'
                }}
            >
                + Upload Image
            </button>
        </>
    );
};

export default Index;