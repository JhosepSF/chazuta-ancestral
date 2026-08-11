import React, { useState } from 'react';
import { associations } from '../data/associations';
import ImageWithFallback from './ImageWithFallback';
import { X, Award, Target, BookOpen } from 'lucide-react';

const Associations = () => {
  const [selectedAssoc, setSelectedAssoc] = useState(null);

  return (
    <section id="asociaciones" className="associations-section section-padding bg-pattern">
      <div className="container">
        {/* Header */}
        <div className="associations-header">
          <span className="badge badge-sage">Quiénes hacen posible esta tradición</span>
          <h2 className="associations-title">Asociaciones artesanales</h2>
        </div>

        {/* Association Cards Grid */}
        <div className="associations-grid">
          {associations.map((assoc) => (
            <div key={assoc.id} className="association-card">
              <div className="association-card-image-box">
                <ImageWithFallback 
                  src={assoc.image} 
                  alt={assoc.name} 
                  className="association-card-image"
                />
              </div>
              
              <div className="association-card-info">
                <h3 className="association-card-title">{assoc.name}</h3>
                <p className="association-card-text">{assoc.description}</p>
                <button 
                  className="btn btn-secondary association-card-btn"
                  onClick={() => setSelectedAssoc(assoc)}
                >
                  <BookOpen size={16} />
                  Conocer asociación
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Association Detail Modal */}
      {selectedAssoc && (
        <div className="modal-backdrop" onClick={() => setSelectedAssoc(null)}>
          <div 
            className="modal-content assoc-modal-content animate-fade-in" 
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              className="modal-close-btn" 
              onClick={() => setSelectedAssoc(null)} 
              aria-label="Cerrar modal"
            >
              <X size={24} />
            </button>

            <div className="assoc-modal-grid">
              <div className="assoc-modal-image-box">
                <ImageWithFallback 
                  src={selectedAssoc.image} 
                  alt={selectedAssoc.name} 
                  className="assoc-modal-image"
                />
              </div>

              <div className="assoc-modal-info">
                <span className="badge">Asociación de Chazuta</span>
                <h2 className="assoc-modal-title">{selectedAssoc.name}</h2>
                
                <div className="assoc-modal-body">
                  <p className="assoc-description-highlight">{selectedAssoc.description}</p>
                  <p className="assoc-description-extended">{selectedAssoc.extendedDescription}</p>

                  <div className="assoc-info-cards">
                    <div className="assoc-info-subcard">
                      <div className="assoc-subcard-header">
                        <Target size={16} className="color-terracotta" />
                        <h4>Propósito</h4>
                      </div>
                      <p>{selectedAssoc.vision}</p>
                    </div>

                    <div className="assoc-info-subcard">
                      <div className="assoc-subcard-header">
                        <Award size={16} className="color-sage" />
                        <h4>Técnicas principales</h4>
                      </div>
                      <ul>
                        {selectedAssoc.techniques.map((t, idx) => (
                          <li key={idx}>{t}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Associations;
