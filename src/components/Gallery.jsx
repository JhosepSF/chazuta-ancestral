import React, { useState } from 'react';
import img_15 from '../assets/images/img_15.jpg';
import img_16 from '../assets/images/img_16.jpg';
import img_17 from '../assets/images/img_17.jpg';
import img_18 from '../assets/images/img_18.jpg';
import img_19 from '../assets/images/img_19.jpg';
import img_20 from '../assets/images/img_20.jpg';
import ImageWithFallback from './ImageWithFallback';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

const Gallery = () => {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const galleryImages = [
    { src: img_15, alt: "Detalle de vasija pintada" },
    { src: img_16, alt: "Maestra artesana pintando" },
    { src: img_17, alt: "Exhibición de platos de arcilla" },
    { src: img_18, alt: "Secado de tinajas al sol" },
    { src: img_19, alt: "Hornos de cocción tradicional" },
    { src: img_20, alt: "Detalle de asas ornamentales" }
  ];

  const handlePrev = (e) => {
    e.stopPropagation();
    setLightboxIndex((prevIndex) => 
      prevIndex === 0 ? galleryImages.length - 1 : prevIndex - 1
    );
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setLightboxIndex((prevIndex) => 
      prevIndex === galleryImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <section className="gallery-section section-padding bg-pattern">
      <div className="container">
        {/* Header */}
        <div className="gallery-header">
          <span className="badge">Galería</span>
          <h2 className="gallery-title">Miradas del taller</h2>
          <p className="gallery-description">
            Una colección visual que captura el proceso de creación, los detalles y el alma de la alfarería chazutina.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="gallery-grid">
          {galleryImages.map((image, idx) => (
            <div 
              key={idx} 
              className="gallery-item"
              onClick={() => setLightboxIndex(idx)}
            >
              <ImageWithFallback 
                src={image.src} 
                alt={image.alt} 
                className="gallery-image"
              />
              <div className="gallery-overlay">
                <Maximize2 size={24} className="gallery-icon" />
                <span className="gallery-item-caption">{image.alt}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div className="lightbox-backdrop" onClick={() => setLightboxIndex(null)}>
          <button 
            className="lightbox-close-btn" 
            onClick={() => setLightboxIndex(null)}
            aria-label="Cerrar galería"
          >
            <X size={28} />
          </button>

          <button 
            className="lightbox-nav-btn nav-left" 
            onClick={handlePrev}
            aria-label="Anterior imagen"
          >
            <ChevronLeft size={36} />
          </button>

          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <ImageWithFallback 
              src={galleryImages[lightboxIndex].src} 
              alt={galleryImages[lightboxIndex].alt} 
              className="lightbox-image"
            />
            <div className="lightbox-caption">
              {galleryImages[lightboxIndex].alt}
            </div>
          </div>

          <button 
            className="lightbox-nav-btn nav-right" 
            onClick={handleNext}
            aria-label="Siguiente imagen"
          >
            <ChevronRight size={36} />
          </button>
        </div>
      )}
    </section>
  );
};

export default Gallery;
