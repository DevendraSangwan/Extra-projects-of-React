import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { productsData } from '../data';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const product = productsData.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="container">
        <h1 className="error">Product not found</h1>
        <Link to="/products" className="back-link">Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <h1>{product.name}</h1>
      <p><strong>Price:</strong> {product.price}</p>
      <p><strong>Description:</strong> {product.description}</p>
      <br />
      <Link to="/products" className="back-link">Back to Products</Link>
    </div>
  );
};

export default ProductDetails;