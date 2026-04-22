import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">
            <Link to={`/product/${product._id}`}>
                <img src={product.image} alt={product.name} />
            </Link>
            <Link to={`/product/${product._id}`}>
                <h3>{product.name}</h3>
            </Link>
            <p>${product.price}</p>
        </div>
    );
};

export default ProductCard;
