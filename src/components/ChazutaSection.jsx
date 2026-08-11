import React from 'react';
import img_14 from '../assets/images/img_14.jpg';
import ImageWithFallback from './ImageWithFallback';
import { Compass, Book, ShieldCheck } from 'lucide-react';

const ChazutaSection = () => {
  return (
    <section id="chazuta" className="chazuta-section section-padding">
      <div className="container">
        <div className="chazuta-split">
          {/* Left Side: Content */}
          <div className="chazuta-content">
            <span className="badge">El origen</span>
            <h2 className="chazuta-title">Chazuta, tierra de tradición</h2>
            <p className="chazuta-text">
              Ubicado en la región San Martín, Chazuta mantiene una estrecha relación con sus expresiones culturales y artesanales. Su cerámica constituye una de las manifestaciones más representativas de la identidad local y forma parte del patrimonio transmitido entre generaciones.
            </p>
            <p className="chazuta-subtext">
              Las orillas del río Huallaga abastecen la arcilla fina, y los bosques amazónicos proveen las resinas y las semillas de donde los artesanos extraen tintes orgánicos únicos. Chazuta no solo crea cerámica; plasma su vida en el barro.
            </p>
          </div>

          {/* Right Side: Image */}
          <div className="chazuta-image-box">
            <div className="chazuta-image-frame">
              <ImageWithFallback 
                src={img_14} 
                alt="Paisaje del distrito de Chazuta, San Martín, Perú" 
                className="chazuta-image"
              />
              <div className="chazuta-image-caption">
                <span>San Martín, Perú</span>
              </div>
            </div>
          </div>
        </div>

        {/* Concept Cards */}
        <div className="chazuta-concepts">
          <div className="concept-card">
            <div className="concept-icon-wrapper">
              <Compass size={24} className="color-terracotta" />
            </div>
            <h3>Cultura</h3>
            <p>Un legado que expresa la estrecha relación entre la comunidad, sus mitos y su entorno natural.</p>
          </div>

          <div className="concept-card">
            <div className="concept-icon-wrapper">
              <Book size={24} className="color-sage" />
            </div>
            <h3>Patrimonio</h3>
            <p>Reconocido a nivel nacional como patrimonio vivo de la alfarería tradicional amazónica peruana.</p>
          </div>

          <div className="concept-card">
            <div className="concept-icon-wrapper">
              <ShieldCheck size={24} className="color-clay" />
            </div>
            <h3>Artesanía</h3>
            <p>Piezas únicas creadas con arcillas locales y tintes 100% orgánicos extraídos de la selva.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChazutaSection;
