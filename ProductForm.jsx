import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addProduct, updateProduct } from '../store/actions/productActions';

const ProductForm = () => {
  const [product, setProduct] = useState({
    title: '',
    category: '',
    price: '',
    description: '',
    image: ''
  });
  const [isEdit, setIsEdit] = useState(false);
  const [error, setError] = useState('');

  const { products } = useSelector(state => state.products);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      setIsEdit(true);
      const existingProduct = products.find(p => p.id === parseInt(id));
      if (existingProduct) {
        setProduct(existingProduct);
      }
    }
  }, [id, products]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct(prev => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) || '' : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!product.title || !product.category || !product.price || !product.description) {
      setError('All fields are required');
      return;
    }

    if (isEdit) {
      dispatch(updateProduct(parseInt(id), product));
      updateLocalStorage();
    } else {
      dispatch(addProduct(product));
      addToLocalStorage(product);
    }

    navigate('/products');
  };

  const addToLocalStorage = (newProduct) => {
    const existingProducts = JSON.parse(localStorage.getItem('products') || '[]');
    const productWithId = { ...newProduct, id: Date.now().toString() };
    existingProducts.push(productWithId);
    localStorage.setItem('products', JSON.stringify(existingProducts));
  };

  const updateLocalStorage = () => {
    const existingProducts = JSON.parse(localStorage.getItem('products') || '[]');
    const updatedProducts = existingProducts.map(p => 
      p.id === product.id ? product : p
    );
    localStorage.setItem('products', JSON.stringify(updatedProducts));
  };

  const styles = {
    container: {
      maxWidth: '500px',
      margin: '40px auto',
      padding: '20px',
      backgroundColor: '#1e1e2f',
      borderRadius: '12px',
      color: '#fff',
      boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
    },
    heading: {
      marginBottom: '20px',
      textAlign: 'center',
    },
    formGroup: {
      marginBottom: '15px',
      display: 'flex',
      flexDirection: 'column',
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
    textarea: {
      padding: '10px',
      borderRadius: '6px',
      border: '1px solid #444',
      backgroundColor: '#121212',
      color: '#fff',
      resize: 'none',
    },
    buttonGroup: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '20px',
    },
    primaryBtn: {
      backgroundColor: '#00d4ff',
      border: 'none',
      padding: '10px',
      borderRadius: '6px',
      cursor: 'pointer',
      color: '#000',
      flex: 1,
      marginRight: '10px',
    },
    secondaryBtn: {
      backgroundColor: '#444',
      border: 'none',
      padding: '10px',
      borderRadius: '6px',
      cursor: 'pointer',
      color: '#fff',
      flex: 1,
    },
    error: {
      backgroundColor: '#ff4d4d',
      padding: '10px',
      borderRadius: '5px',
      marginBottom: '15px',
      textAlign: 'center',
    }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>
        {isEdit ? 'Edit Product' : 'Add New Product'}
      </h2>

      {error && <div style={styles.error}>{error}</div>}

      <form onSubmit={handleSubmit}>
        <div style={styles.formGroup}>
          <label style={styles.label}>Product Title</label>
          <input
            type="text"
            name="title"
            value={product.title}
            onChange={handleChange}
            style={styles.input}
            placeholder="Enter product title"
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Category</label>
          <input
            type="text"
            name="category"
            value={product.category}
            onChange={handleChange}
            style={styles.input}
            placeholder="Enter category"
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Price</label>
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            style={styles.input}
            placeholder="Enter price"
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Image URL</label>
          <input
            type="text"
            name="image"
            value={product.image}
            onChange={handleChange}
            style={styles.input}
            placeholder="Enter image URL"
          />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Description</label>
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
            style={styles.textarea}
            rows={3}
            placeholder="Enter product description"
          />
        </div>

        <div style={styles.buttonGroup}>
          <button type="submit" style={styles.primaryBtn}>
            {isEdit ? 'Update Product' : 'Add Product'}
          </button>

          <button
            type="button"
            style={styles.secondaryBtn}
            onClick={() => navigate('/products')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductForm;