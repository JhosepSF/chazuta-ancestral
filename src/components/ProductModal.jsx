import React, { useEffect } from 'react';
import { X, CheckCircle2, AlertTriangle, Hammer, Users } from 'lucide-react';
import ImageWithFallback from './ImageWithFallback';

const ProductModal = ({ product, onClose }) => {
  useEffect(() => {
    // Prevent background scrolling when modal is open
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!product) return null;

  const { name, category, image, description, association, technique, available } = product;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div 
        className="modal-content animate-fade-in" 
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose} aria-label="Cerrar modal">
          <X size={24} />
        </button>

        <div className="modal-grid">
          {/* Left Column: Image */}
          <div className="modal-image-container">
            <ImageWithFallback 
              src={image} 
              alt={name} 
              className="modal-image"
            />
          </div>

          {/* Right Column: Info */}
          <div className="modal-info">
            <span className="badge badge-sage">{category}</span>
            <h2 className="modal-title">{name}</h2>
            
            <p className="modal-description">{description}</p>

            <div className="modal-details">
              <div className="modal-detail-item">
                <Users className="detail-icon" size={20} />
                <div>
                  <h4>Asociación</h4>
                  <p>{association}</p>
                </div>
              </div>

              <div className="modal-detail-item">
                <Hammer className="detail-icon" size={20} />
                <div>
                  <h4>Técnica y Acabado</h4>
                  <p>{technique}</p>
                </div>
              </div>
            </div>

            {/* Availability and CTA */}
            <div className="modal-footer">
              <div className="availability-box">
                {available ? (
                  <div className="status-badge status-available">
                    <CheckCircle2 size={16} />
                    <span>Disponible en taller</span>
                  </div>
                ) : (
                  <div className="status-badge status-unavailable">
                    <AlertTriangle size={16} />
                    <span>Bajo pedido / Exhibición</span>
                  </div>
                )}
              </div>
              <p className="modal-footer-notice">
                * Las piezas se comercializan directamente a través de las asociaciones artesanales.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductModal;
