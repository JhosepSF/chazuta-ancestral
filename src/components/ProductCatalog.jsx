import React, { useState } from 'react';
import { products } from '../data/products';
import ProductCard from './ProductCard';
import ProductModal from './ProductModal';
import { Layers } from 'lucide-react';

const ProductCatalog = () => {
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filters = ['Todos', 'Tradicional', 'Utilitaria', 'Decorativa'];

  const filteredProducts = activeFilter === 'Todos'
    ? products
    : products.filter(p => p.category === activeFilter);

  return (
    <section id="catalogo" className="catalog-section section-padding bg-pattern">
      <div className="container">
        {/* Header */}
        <div className="catalog-header">
          <span className="badge badge-sage">Nuestro arte</span>
          <h2 className="catalog-title">Cerámica artesanal</h2>
          <p className="catalog-description">
            Conoce algunas de las piezas que forman parte de la producción artesanal de Chazuta.
          </p>
        </div>

        {/* Filters */}
        <div className="catalog-filters">
          <div className="filter-pill-container">
            {filters.map((filter) => (
              <button
                key={filter}
                className={`filter-pill ${activeFilter === filter ? 'active' : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter === 'Todos' && <Layers size={14} style={{ marginRight: '4px' }} />}
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="catalog-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewDetails={setSelectedProduct}
            />
          ))}
        </div>

        {/* Details Modal */}
        {selectedProduct && (
          <ProductModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </div>
    </section>
  );
};

export default ProductCatalog;
