import React from 'react';

interface Product {
  id: number;
  name: string;
  imageUrl: string;
  description: string;
}

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="product-card">
      {/* Imagem com ALT descritivo */}
      <img src={product.imageUrl} className="product-image" alt={`Foto do produto ${product.name}`} />
      
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      
      {/* Link com texto descritivo claro */}
      <a href={`/produtos/${product.id}`} className="view-details-link">
        Ver detalhes do produto {product.name}
      </a>
      
      <div className="cart-controls">
        {/* Label e Input corretamente associados via htmlFor e id */}
        <label htmlFor={`quantity-${product.id}`} className="quantity-label">
          Quantidade:
        </label>
        <input 
          type="number" 
          id={`quantity-${product.id}`} 
          defaultValue={1} 
          className="quantity-input" 
        />
      </div>
    </div>
  );
};
