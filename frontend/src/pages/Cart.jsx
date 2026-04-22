import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext, API_URL } from '../context/AuthContext';
import axios from 'axios';

const Cart = () => {
    const { cartItems, removeFromCart, clearCart, addToCart } = useContext(CartContext);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    const totalPrice = cartItems.reduce((acc, item) => acc + item.qty * item.price, 0).toFixed(2);

    const checkoutHandler = async () => {
        if (!user) {
            navigate('/login');
        } else {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`
                    }
                };

                await axios.post(`${API_URL}/orders`, {
                    orderItems: cartItems,
                    totalPrice: Number(totalPrice)
                }, config);

                alert('Order placed successfully!');
                clearCart();
                navigate('/');
            } catch (error) {
                alert('Error placing order');
            }
        }
    };

    return (
        <div>
            <h2>Shopping Cart</h2>
            {cartItems.length === 0 ? (
                <p>Your cart is empty. <Link to="/">Go Back</Link></p>
            ) : (
                <div>
                    {cartItems.map((item) => (
                        <div key={item.product} className="cart-item">
                            <img src={item.image} alt={item.name} />
                            <Link to={`/product/${item.product}`}>{item.name}</Link>
                            <p>${item.price}</p>
                            <select
                                value={item.qty}
                                onChange={(e) => addToCart(item, Number(e.target.value))}
                            >
                                {[1, 2, 3, 4, 5].map((x) => (
                                    <option key={x} value={x}>{x}</option>
                                ))}
                            </select>
                            <button className="btn btn-danger" onClick={() => removeFromCart(item.product)}>
                                Remove
                            </button>
                        </div>
                    ))}
                    <div style={{ marginTop: '20px', padding: '15px', background: '#fff', border: '1px solid #ddd' }}>
                        <h3>Subtotal: ${totalPrice}</h3>
                        <button className="btn" onClick={checkoutHandler} disabled={cartItems.length === 0}>
                            Proceed to Checkout
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
