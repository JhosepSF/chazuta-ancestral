import React from 'react';
import img_1 from '../assets/images/img_1.jpg';
import ImageWithFallback from './ImageWithFallback';
import { ArrowRight, Compass } from 'lucide-react';

const Hero = () => {
  const handleScrollTo = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="inicio" className="hero-section section-padding bg-pattern">
      {/* Decorative linear SVG pattern at the top corner */}
      <div className="hero-pattern-top">
        <svg width="180" height="180" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,0 L20,0 L10,10 L30,10 L20,20 L40,20 L30,30 L50,30 L40,40 L60,40" stroke="#C98262" strokeWidth="0.75" strokeLinecap="round" />
          <path d="M0,10 L10,10 L0,20 L20,20 L10,30 L30,30 L20,40 L40,40 L30,50 L50,50" stroke="#9EAD91" strokeWidth="0.75" strokeLinecap="round" />
        </svg>
      </div>

      <div className="container hero-container animate-fade-in">
        {/* Left Side: Text */}
        <div className="hero-content">
          <span className="badge badge-sage">Artesanía de San Martín</span>
          <h1 className="hero-title">Chazuta Ancestral</h1>
          <h2 className="hero-subtitle">
            Cerámica que conserva <br />
            <span>historias, tradición e identidad.</span>
          </h2>
          <p className="hero-text">
            Descubre la riqueza de la cerámica artesanal de Chazuta, piezas elaboradas mediante conocimientos transmitidos entre generaciones y que representan parte de la identidad cultural de nuestra Amazonía.
          </p>
          <div className="hero-actions">
            <button 
              className="btn btn-primary"
              onClick={() => handleScrollTo('catalogo')}
            >
              <Compass size={18} />
              Explorar catálogo
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => handleScrollTo('tradicion')}
            >
              Conocer nuestra tradición
              <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Right Side: Image Composition */}
        <div className="hero-image-wrapper">
          <div className="hero-image-frame">
            <ImageWithFallback 
              src={img_1} 
              alt="Composición de cerámica tradicional de Chazuta" 
              className="hero-image"
            />
            {/* Overlay clay-colored badge ornament */}
            <div className="hero-image-ornament">
              <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="40" stroke="#FAF8F3" strokeWidth="2" strokeDasharray="3,3" />
                <path d="M50 20 L50 80 M20 50 L80 50" stroke="#FAF8F3" strokeWidth="1.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
