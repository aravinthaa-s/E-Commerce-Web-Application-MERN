import React, { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { AuthContext, API_URL } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    // Form state
    const [name, setName] = useState('');
    const [price, setPrice] = useState(0);
    const [image, setImage] = useState('');
    const [category, setCategory] = useState('');
    const [description, setDescription] = useState('');
    const [editProductId, setEditProductId] = useState(null);

    // Products state
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    // Add logic to restrict access
    useEffect(() => {
        if (!user || !user.isAdmin) {
            navigate('/');
        }
    }, [user, navigate]);

    // Fetch products
    const fetchProducts = async () => {
        try {
            const { data } = await axios.get(`${API_URL}/products`);
            setProducts(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching products:', error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const submitHandler = async (e) => {
        e.preventDefault();
        try {
            const config = {
                headers: {
                    Authorization: `Bearer ${user.token}`
                }
            };

            if (editProductId) {
                // Update Product
                await axios.put(`${API_URL}/products/${editProductId}`, {
                    name, price, image, category, description
                }, config);
                alert('Product updated successfully');
            } else {
                // Create Product
                await axios.post(`${API_URL}/products`, {
                    name, price, image, category, description
                }, config);
                alert('Product created successfully');
            }

            // reset form & refresh list
            clearForm();
            fetchProducts();
        } catch (error) {
            alert(error.response?.data?.message || 'Error processing product');
        }
    };

    const deleteHandler = async (id) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`
                    }
                };
                await axios.delete(`${API_URL}/products/${id}`, config);
                alert('Product deleted successfully');
                fetchProducts();
            } catch (error) {
                alert(error.response?.data?.message || 'Error deleting product');
            }
        }
    };

    const editHandler = (product) => {
        setEditProductId(product._id);
        setName(product.name);
        setPrice(product.price);
        setImage(product.image);
        setCategory(product.category);
        setDescription(product.description);
        window.scrollTo(0, 0); // scroll back to top of the form
    };

    const clearForm = () => {
        setEditProductId(null);
        setName('');
        setPrice(0);
        setImage('');
        setCategory('');
        setDescription('');
    };

    if (!user || !user.isAdmin) return null;

    return (
        <div style={{ padding: '20px' }}>
            <div className="form-container" style={{ maxWidth: '600px', margin: '0 auto' }}>
                <h2>{editProductId ? 'Admin Dashboard - Edit Product' : 'Admin Dashboard - Add Product'}</h2>
                <form onSubmit={submitHandler}>
                    <div className="form-group">
                        <label>Product Name</label>
                        <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Price</label>
                        <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Image URL</label>
                        <input type="text" value={image} onChange={(e) => setImage(e.target.value)} required />
                        <small>Provide a valid image URL for simplicity</small>
                    </div>
                    <div className="form-group">
                        <label>Category</label>
                        <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} required />
                    </div>
                    <div className="form-group">
                        <label>Description</label>
                        <textarea rows="3" value={description} onChange={(e) => setDescription(e.target.value)} required></textarea>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <button type="submit" className="btn" style={{ flex: 1 }}>{editProductId ? 'Update Product' : 'Create Product'}</button>
                        {editProductId && (
                            <button type="button" className="btn btn-secondary" onClick={clearForm} style={{ flex: 1, backgroundColor: '#6c757d' }}>Cancel Edit</button>
                        )}
                    </div>
                </form>
            </div>

            <hr style={{ margin: '40px 0' }} />

            <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                <h2>Product List</h2>
                {loading ? (
                    <p>Loading products...</p>
                ) : products.length === 0 ? (
                    <p>No products available.</p>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
                        <thead>
                            <tr style={{ background: '#f4f4f4', textAlign: 'left' }}>
                                <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Image</th>
                                <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Name</th>
                                <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Price</th>
                                <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Category</th>
                                <th style={{ padding: '10px', borderBottom: '2px solid #ddd' }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.map(product => (
                                <tr key={product._id} style={{ borderBottom: '1px solid #ddd' }}>
                                    <td style={{ padding: '10px' }}>
                                        <img src={product.image} alt={product.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                                    </td>
                                    <td style={{ padding: '10px' }}>{product.name}</td>
                                    <td style={{ padding: '10px' }}>${product.price}</td>
                                    <td style={{ padding: '10px' }}>{product.category}</td>
                                    <td style={{ padding: '10px' }}>
                                        <button className="btn" style={{ padding: '5px 10px', marginRight: '10px', fontSize: '14px' }} onClick={() => editHandler(product)}>Edit</button>
                                        <button className="btn btn-danger" style={{ padding: '5px 10px', fontSize: '14px', backgroundColor: '#dc3545' }} onClick={() => deleteHandler(product._id)}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
