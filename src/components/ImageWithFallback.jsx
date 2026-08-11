import React, { useState } from 'react';

const ImageWithFallback = ({ src, alt, className = '', ...props }) => {
  const [isFallback, setIsFallback] = useState(false);

  const handleLoad = (e) => {
    // If the image is the dummy 1x1 pixel JPEG, fallback to the stylized SVG
    if (e.target.naturalWidth <= 1 && e.target.naturalHeight <= 1) {
      setIsFallback(true);
    }
  };

  const handleError = () => {
    setIsFallback(true);
  };

  if (isFallback || !src) {
    return (
      <div 
        className={`relative overflow-hidden flex flex-col items-center justify-center bg-pattern ${className}`}
        style={{
          backgroundColor: '#F4EBDD',
          minHeight: '200px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '2rem',
          textAlign: 'center',
          position: 'relative'
        }}
        {...props}
      >
        {/* Amazonian geometric background pattern lines (SVG) */}
        <svg 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            opacity: 0.15,
            pointerEvents: 'none'
          }} 
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 100 100" 
          preserveAspectRatio="none"
        >
          <path d="M0,20 L50,0 L100,20 L100,30 L50,10 L0,30 Z" fill="#9B725C" />
          <path d="M0,50 L50,30 L100,50 L100,60 L50,40 L0,60 Z" fill="#9B725C" />
          <path d="M0,80 L50,60 L100,80 L100,90 L50,70 L0,90 Z" fill="#9B725C" />
          <line x1="0" y1="5" x2="100" y2="5" stroke="#C98262" strokeWidth="0.5" strokeDasharray="2,2" />
          <line x1="0" y1="95" x2="100" y2="95" stroke="#C98262" strokeWidth="0.5" strokeDasharray="2,2" />
        </svg>

        {/* Center vase icon */}
        <svg 
          style={{
            width: '48px',
            height: '48px',
            color: '#C98262',
            marginBottom: '1rem',
            position: 'relative',
            zIndex: 1
          }} 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1.5" 
          viewBox="0 0 24 24" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3 7.5 7.03 7.5 12s2.015 9 4.5 9zm0 0c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 18c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3M3.284 14.253a8.959 8.959 0 010-4.506m17.432 4.506a8.959 8.959 0 000-4.506" />
        </svg>

        <span 
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            color: '#463D38',
            fontSize: '1rem',
            fontWeight: '500',
            position: 'relative',
            zIndex: 1
          }}
        >
          {alt || "Artesanía de Chazuta"}
        </span>
        <span 
          style={{
            fontFamily: "'Inter', sans-serif",
            color: '#70645D',
            fontSize: '0.75rem',
            marginTop: '0.25rem',
            letterSpacing: '0.05em',
            textTransform: 'uppercase',
            position: 'relative',
            zIndex: 1
          }}
        >
          Cerámica Ancestral
        </span>
      </div>
    );
  }

  return (
    <img 
      src={src} 
      alt={alt} 
      className={className} 
      onLoad={handleLoad} 
      onError={handleError} 
      {...props} 
    />
  );
};

export default ImageWithFallback;
