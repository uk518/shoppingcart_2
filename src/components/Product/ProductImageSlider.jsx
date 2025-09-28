// src/components/Product/ProductImageSlider.jsx
import React, { useState } from 'react';
import './ProductImageSlider.css';

const ProductImageSlider = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  if (!images || images.length === 0) return null;

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <div className="slider-container">
      <img
        src={images[currentIndex]}
        alt={`Slide ${currentIndex + 1}`}
        loading="lazy"
      />
      <div className="slider-controls">
        <button onClick={prevImage}>⟨</button>
        <span>{currentIndex + 1} / {images.length}</span>
        <button onClick={nextImage}>⟩</button>
      </div>
    </div>
  );
};

export default ProductImageSlider;
