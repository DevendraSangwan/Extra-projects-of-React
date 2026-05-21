import React from 'react';
import { Link } from 'react-router-dom';
import { productsData } from '../data';
import './Products.css';

const Products = () => {
  return (
    <div className="container">
      <h1>Our Products</h1>
      <div className="product-grid">
        {productsData.map((product) => (
          <div key={product.id} className="product-card">
            <h3>{product.name}</h3>
            <p>{product.price}</p>
            <Link to={`/product/${product.id}`} className="product-link">
              View Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;