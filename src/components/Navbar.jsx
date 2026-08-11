import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // height of navbar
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
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-container">
        {/* Brand / Logo */}
        <a href="#inicio" onClick={(e) => handleNavClick(e, 'inicio')} className="nav-brand">
          <svg 
            className="nav-logo-icon"
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="1.5" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 21c-4.97 0-9-1.79-9-4s4.03-4 9-4 9 1.79 9 4-4.03 4-9 4z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 13c-3.31 0-6-1.34-6-3s2.69-3 6-3 6 1.34 6 3-2.69 3-6 3z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 7c-2.21 0-4-.9-4-2s1.79-2 4-2 4 .9 4 2-1.79 2-4 2z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 17v-4M19 17v-4" />
          </svg>
          <div className="nav-logo-text">
            <span className="logo-title">CHAZUTA ANCESTRAL</span>
            <span className="logo-subtitle">Cerámica, tradición e identidad</span>
          </div>
        </a>

        {/* Desktop Menu */}
        <ul className="nav-links">
          <li><a href="#inicio" onClick={(e) => handleNavClick(e, 'inicio')}>Inicio</a></li>
          <li><a href="#tradicion" onClick={(e) => handleNavClick(e, 'tradicion')}>Nuestra tradición</a></li>
          <li><a href="#catalogo" onClick={(e) => handleNavClick(e, 'catalogo')}>Catálogo</a></li>
          <li><a href="#asociaciones" onClick={(e) => handleNavClick(e, 'asociaciones')}>Asociaciones</a></li>
          <li><a href="#chazuta" onClick={(e) => handleNavClick(e, 'chazuta')}>Chazuta</a></li>
          <li><a href="#contacto" onClick={(e) => handleNavClick(e, 'contacto')}>Contacto</a></li>
        </ul>

        {/* Mobile Toggle Button */}
        <button 
          className="nav-mobile-toggle" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Cerrar menú" : "Abrir menú"}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`nav-mobile-menu ${isOpen ? 'active' : ''}`}>
        <ul className="nav-mobile-links">
          <li><a href="#inicio" onClick={(e) => handleNavClick(e, 'inicio')}>Inicio</a></li>
          <li><a href="#tradicion" onClick={(e) => handleNavClick(e, 'tradicion')}>Nuestra tradición</a></li>
          <li><a href="#catalogo" onClick={(e) => handleNavClick(e, 'catalogo')}>Catálogo</a></li>
          <li><a href="#asociaciones" onClick={(e) => handleNavClick(e, 'asociaciones')}>Asociaciones</a></li>
          <li><a href="#chazuta" onClick={(e) => handleNavClick(e, 'chazuta')}>Chazuta</a></li>
          <li><a href="#contacto" onClick={(e) => handleNavClick(e, 'contacto')}>Contacto</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
