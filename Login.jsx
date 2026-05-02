import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { login, checkAuth } from '../store/actions/authActions';

const Login = () => {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const [error, setError] = useState('');

  const { loading, error: authError, isAuthenticated } = useSelector(state => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(checkAuth());
    if (isAuthenticated) {
      navigate('/products');
    }
  }, [dispatch, isAuthenticated, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!credentials.username || !credentials.password) {
      setError('Please enter both username and password');
      return;
    }

    dispatch(login(credentials.username, credentials.password));
  };

  if (isAuthenticated) return null;

  const styles = {
    container: {
      height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#121212',
    },
    card: {
      backgroundColor: '#1e1e2f',
      padding: '25px',
      borderRadius: '12px',
      width: '350px',
      color: '#fff',
      boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
    },
    header: {
      textAlign: 'center',
      marginBottom: '20px',
    },
    formGroup: {
      display: 'flex',
      flexDirection: 'column',
      marginBottom: '15px',
    },
    label: {
      marginBottom: '5px',
      fontSize: '14px',
    },
    input: {
      padding: '10px',
      borderRadius: '6px',
      border: '1px solid #444',
      backgroundColor: '#121212',
      color: '#fff',
    },
    button: {
      width: '100%',
      padding: '10px',
      borderRadius: '6px',
      border: 'none',
      backgroundColor: '#00d4ff',
      color: '#000',
      cursor: 'pointer',
      marginTop: '10px',
    },
    error: {
      backgroundColor: '#ff4d4d',
      padding: '10px',
      borderRadius: '5px',
      marginBottom: '15px',
      textAlign: 'center',
    },
    footer: {
      marginTop: '15px',
      textAlign: 'center',
      fontSize: '12px',
      color: '#aaa',
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h3 style={styles.header}>Login</h3>

        {(error || authError) && (
          <div style={styles.error}>
            {error || authError}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label style={styles.label}>Username</label>
            <input
              type="text"
              name="username"
              value={credentials.username}
              onChange={handleChange}
              style={styles.input}
              placeholder="Enter username"
            />
          </div>

          <div style={styles.formGroup}>
            <label style={styles.label}>Password</label>
            <input
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              style={styles.input}
              placeholder="Enter password"
            />
          </div>

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div style={styles.footer}>
          Demo: username: <b>dharm</b>, password: <b>dharm@1906</b>
        </div>
      </div>
    </div>
  );
};

export default Login;