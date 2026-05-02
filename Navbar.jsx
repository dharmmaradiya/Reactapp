import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../store/actions/authActions';

const Navbar = () => {
  const { isAuthenticated, user } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const styles = {
    navbar: {
      backgroundColor: '#1e1e2f',
      padding: '12px 20px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      color: '#fff',
    },
    brand: {
      fontSize: '20px',
      fontWeight: 'bold',
      textDecoration: 'none',
      color: '#00d4ff',
    },
    navLinks: {
      display: 'flex',
      alignItems: 'center',
      gap: '15px',
    },
    link: {
      textDecoration: 'none',
      color: '#fff',
      fontSize: '14px',
      transition: '0.3s',
    },
    button: {
      backgroundColor: 'transparent',
      border: '1px solid #00d4ff',
      color: '#00d4ff',
      padding: '5px 10px',
      cursor: 'pointer',
      borderRadius: '5px',
    },
    welcome: {
      marginRight: '10px',
      fontSize: '14px',
    }
  };

  return (
    <nav style={styles.navbar}>
      <Link to="/" style={styles.brand}>
        Product Manager
      </Link>

      <div style={styles.navLinks}>
        {isAuthenticated && (
          <Link to="/add-product" style={styles.link}>
            Add Product
          </Link>
        )}

        {isAuthenticated ? (
          <>
            <span style={styles.welcome}>
              Welcome, {user?.username}
            </span>
            <button style={styles.button} onClick={handleLogout}>
              Sign Out
            </button>
          </>
        ) : (
          <Link to="/login" style={styles.link}>
            Login
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;