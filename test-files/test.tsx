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
      {/* Erro: Imagem sem atributo ALT */}
      <img src={product.imageUrl} className="product-image" />
      
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      
      {/* Erro: Link vazio sem texto descritivo */}
      <a href={`/produtos/${product.id}`} className="view-details-link"></a>
      
      <div className="cart-controls">
        {/* Erro: Label não associada ao input (falta htmlFor no label ou id no input) */}
        <label className="quantity-label">Quantidade:</label>
        <input type="number" defaultValue={1} className="quantity-input" />
      </div>
    </div>
  );
};
