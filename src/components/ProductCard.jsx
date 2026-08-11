import React from 'react';
import ImageWithFallback from './ImageWithFallback';
import { Eye } from 'lucide-react';

const ProductCard = ({ product, onViewDetails }) => {
  const { name, category, image, description } = product;

  return (
    <div className="product-card">
      <div className="product-card-image-container">
        <ImageWithFallback 
          src={image} 
          alt={name} 
          className="product-card-image"
        />
        <span className="product-card-category-badge">{category}</span>
      </div>
      
      <div className="product-card-info">
        <h3 className="product-card-title">{name}</h3>
        <p className="product-card-description">
          {description.length > 90 ? `${description.substring(0, 87)}...` : description}
        </p>
        <button 
          className="btn-text product-card-btn"
          onClick={() => onViewDetails(product)}
        >
          <Eye size={16} />
          Ver detalle
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
