import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
    const { user, logout } = useContext(AuthContext);
    const { cartItems } = useContext(CartContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <h1><Link to="/">ShopCenter</Link></h1>
            <div className="nav-links">
                <Link to="/cart">Cart ({cartItems.length})</Link>
                {user ? (
                    <>
                        {user.isAdmin && <Link to="/admin">Admin</Link>}
                        <button onClick={handleLogout}>Logout ({user.name})</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
