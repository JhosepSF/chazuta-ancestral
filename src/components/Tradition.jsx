import React from 'react';
import img_2 from '../assets/images/img_2.jpg';
import ImageWithFallback from './ImageWithFallback';
import { Award, Hammer, Heart } from 'lucide-react';

const Tradition = () => {
  return (
    <section id="tradicion" className="tradition-section section-padding">
      <div className="container tradition-container">
        {/* Left Column: Image Composition */}
        <div className="tradition-image-wrapper">
          <div className="tradition-image-frame">
            <ImageWithFallback 
              src={img_2} 
              alt="Manos artesanas modelando arcilla" 
              className="tradition-image"
            />
            {/* Soft decorative shadow frame behind */}
            <div className="tradition-image-backdrop"></div>
          </div>
        </div>

        {/* Right Column: Text & Features */}
        <div className="tradition-content">
          <span className="badge">Nuestra historia</span>
          <h2 className="tradition-title">Una tradición que permanece viva</h2>
          <p className="tradition-text">
            La cerámica de Chazuta representa una expresión cultural transmitida entre generaciones. Sus piezas combinan conocimientos tradicionales, trabajo manual, arcilla y elementos gráficos que reflejan la relación entre las comunidades, su territorio y su identidad.
          </p>

          <div className="tradition-indicators">
            <div className="indicator-card">
              <div className="indicator-icon-box bg-terracotta">
                <Award size={20} />
              </div>
              <div className="indicator-info">
                <h3>Tradición</h3>
                <p>Saberes ancestrales transmitidos de generación en generación.</p>
              </div>
            </div>

            <div className="indicator-card">
              <div className="indicator-icon-box bg-sage">
                <Hammer size={20} />
              </div>
              <div className="indicator-info">
                <h3>Hecho a mano</h3>
                <p>Cada vasija es moldeada y decorada manualmente de forma única.</p>
              </div>
            </div>

            <div className="indicator-card">
              <div className="indicator-icon-box bg-clay">
                <Heart size={20} />
              </div>
              <div className="indicator-info">
                <h3>Identidad cultural</h3>
                <p>Diseños e iconografías inspiradas en la naturaleza amazónica.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tradition;
