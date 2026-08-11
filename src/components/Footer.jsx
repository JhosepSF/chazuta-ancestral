import React from 'react';

const Footer = () => {
  const handleScrollTo = (e, sectionId) => {
    e.preventDefault();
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
    <footer className="footer-section">
      {/* Repeating traditional geometric line pattern ornament */}
      <div className="footer-pattern-divider">
        <svg width="100%" height="24" viewBox="0 0 1200 24" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path 
            d="M0,12 L30,0 L60,12 L90,24 L120,12 L150,0 L180,12 L210,24 L240,12 L270,0 L300,12 L330,24 L360,12 L390,0 L420,12 L450,24 L480,12 L510,0 L540,12 L570,24 L600,12 L630,0 L660,12 L690,24 L720,12 L750,0 L780,12 L810,24 L840,12 L870,0 L900,12 L930,24 L960,12 L990,0 L1020,12 L1050,24 L1080,12 L1110,0 L1140,12 L1170,24 L1200,12" 
            stroke="#C98262" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
          <path 
            d="M0,12 L30,24 L60,12 L90,0 L120,12 L150,24 L180,12 L210,0 L240,12 L270,24 L300,12 L330,0 L360,12 L390,24 L420,12 L450,0 L480,12 L510,24 L540,12 L570,0 L600,12 L630,24 L660,12 L690,0 L720,12 L750,24 L780,12 L810,0 L840,12 L870,24 L900,12 L930,0 L960,12 L990,24 L1020,12 L1050,0 L1080,12 L1110,24 L1140,12 L1170,0 L1200,12" 
            stroke="#9EAD91" 
            strokeWidth="1" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeDasharray="4,4"
          />
        </svg>
      </div>

      <div className="container footer-container">
        {/* Brand info */}
        <div className="footer-brand-box">
          <div className="footer-brand">
            <svg 
              className="footer-logo-icon"
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="1.5" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c-4.97 0-9-1.79-9-4s4.03-4 9-4 9 1.79 9 4-4.03 4-9 4z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 13c-3.31 0-6-1.34-6-3s2.69-3 6-3 6 1.34 6 3-2.69 3-6 3z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 17v-4M19 17v-4" />
            </svg>
            <span className="footer-title">CHAZUTA ANCESTRAL</span>
          </div>
          <span className="footer-subtitle">Cerámica, tradición e identidad</span>
          <p className="footer-about">
            Proyecto orientado a la promoción de la cerámica artesanal del distrito de Chazuta, San Martín – Perú.
          </p>
        </div>

        {/* Small Navigation */}
        <div className="footer-nav">
          <h4>Navegación</h4>
          <ul className="footer-links">
            <li><a href="#inicio" onClick={(e) => handleScrollTo(e, 'inicio')}>Inicio</a></li>
            <li><a href="#catalogo" onClick={(e) => handleScrollTo(e, 'catalogo')}>Catálogo</a></li>
            <li><a href="#asociaciones" onClick={(e) => handleScrollTo(e, 'asociaciones')}>Asociaciones</a></li>
            <li><a href="#contacto" onClick={(e) => handleScrollTo(e, 'contacto')}>Contacto</a></li>
          </ul>
        </div>
      </div>

      {/* Copyright area */}
      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <span>© 2026 Chazuta Ancestral. Todos los derechos reservados.</span>
          <span>Desarrollado para la preservación de la identidad cultural amazónica.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
