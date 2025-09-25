import React from 'react';

const ProductCard = ({ product, onEdit, onDelete }) => {
  const API_BASE_URL = 'http://localhost:5000';

  return (
    <div className="product-card">
      <div className="product-image">
        {product.images && product.images.length > 0 ? (
          <img 
            src={`${API_BASE_URL}${product.images[0]}`} 
            alt={product.name}
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/200x200?text=No+Image';
            }}
          />
        ) : (
          <div className="no-image">No Image</div>
        )}
      </div>

      <div className="product-info">
        <h3 className="product-name">{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <p className="product-category">Category: {product.category?.name || 'N/A'}</p>
        <div className="product-details">
          <span className="product-price">${product.price}</span>
          <span className="product-stock">Stock: {product.stock}</span>
          <span className={`product-status ${product.status}`}>
            {product.status}
          </span>
        </div>
      </div>

      <div className="product-actions">
        <button onClick={() => onEdit(product)} className="edit-btn">
          Edit
        </button>
        <button 
          onClick={() => onDelete(product._id)} 
          className="delete-btn"
          style={{ marginLeft: '10px' }}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
