import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { CartContext } from '../context/CartContext';
import { API_URL } from '../context/AuthContext';

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState({});
    const [qty, setQty] = useState(1);
    const { addToCart } = useContext(CartContext);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`${API_URL}/products/${id}`);
                setProduct(data);
                setLoading(false);
            } catch (error) {
                console.error(error);
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const addToCartHandler = () => {
        addToCart(product, qty);
        navigate('/cart');
    };

    if (loading) return <h2>Loading...</h2>;
    if (!product.name) return <h2>Product not found</h2>;

    return (
        <div style={{ display: 'flex', gap: '30px', marginTop: '20px' }}>
            <div style={{ flex: '1' }}>
                <img src={product.image} alt={product.name} style={{ width: '100%', borderRadius: '8px' }} />
            </div>
            <div style={{ flex: '1' }}>
                <h2>{product.name}</h2>
                <hr style={{ margin: '10px 0' }} />
                <h3>Price: ${product.price}</h3>
                <p><strong>Description:</strong> {product.description}</p>
                <p><strong>Category:</strong> {product.category}</p>

                <div style={{ marginTop: '20px' }}>
                    <label>Quantity: </label>
                    <select value={qty} onChange={(e) => setQty(e.target.value)}>
                        {[1, 2, 3, 4, 5].map((x) => (
                            <option key={x} value={x}>{x}</option>
                        ))}
                    </select>
                </div>

                <button className="btn" onClick={addToCartHandler}>
                    Add to Cart
                </button>
            </div>
        </div>
    );
};

export default ProductDetails;
