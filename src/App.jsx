import React, { useState } from 'react'
import RoomScene from './components/main'
import SideBar from "./components/SideBar";
// const textureList = Array.from({ length: 10 }, (_, i) => `/textures/texture${i + 1}.jpg`)

export default function App() {
  const [selectedFace, setSelectedFace] = useState(null)
  const [applyTextureToFace, setApplyTextureToFace] = useState(() => () => { })

  const handleImageSelect = (image) => {
    if (selectedFace !== null && applyTextureToFace) {
      applyTextureToFace(image.path);
      setSelectedFace(null);
      setApplyTextureToFace(() => () => { });
    }
  };

  return (
    <div style={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden' }}>
      <div style={{
        padding: '10px',
        boxSizing: 'border-box',
        transform: `translateX(${selectedFace !== null ? '0' : '-100%'})`,
        transition: 'transform 0.3s ease-in-out',
        position: 'absolute',
        height: '100%',
        zIndex: 10,
        background: '#f0f4f8',
      }}>
        <h3 style={{ margin: '0 0 15px 0', color: '#333' }}>Select a texture</h3>
        <SideBar onImageSelect={handleImageSelect} />
        <button 
          style={{
            padding: '10px',
            backgroundColor: '#444',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            position: 'fixed',
            bottom: '20px',
            left: '10px',
            zIndex: '20'
          }}
          onClick={() => {
            setSelectedFace(null)
            setApplyTextureToFace(() => () => { })
          }}>
          Cancel
        </button>
      </div>
      <div style={{ flex: 1, position: 'relative' }}>
        <RoomScene
          onFaceClick={(faceIndex, applyTexture) => {
            setSelectedFace(faceIndex)
            setApplyTextureToFace(() => applyTexture)
          }}
        />
      </div>
    </div>
  )
}