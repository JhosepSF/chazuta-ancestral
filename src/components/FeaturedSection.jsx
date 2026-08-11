import React from 'react';
import img_11 from '../assets/images/img_11.jpg';
import ImageWithFallback from './ImageWithFallback';
import { Quote } from 'lucide-react';

const FeaturedSection = () => {
  return (
    <section className="featured-section section-padding">
      <div className="container featured-container">
        {/* Left column: quote text */}
        <div className="featured-content">
          <div className="quote-icon-container">
            <Quote size={40} className="quote-icon" />
          </div>
          <h2 className="featured-title">Cada pieza guarda una historia</h2>
          <p className="featured-text">
            Detrás de cada pieza existe conocimiento, dedicación y una tradición artesanal que ha sido transmitida entre generaciones.
          </p>
          
          <blockquote className="featured-quote">
            “Tradición que toma forma en las manos de Chazuta.”
          </blockquote>
        </div>

        {/* Right column: Image */}
        <div className="featured-image-wrapper">
          <div className="featured-image-frame">
            <ImageWithFallback 
              src={img_11} 
              alt="Detalle de diseño e iconografía en cerámica de Chazuta" 
              className="featured-image"
            />
            {/* Visual offset background border */}
            <div className="featured-image-border"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedSection;
