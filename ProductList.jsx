import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchProducts, deleteProduct, searchProducts, filterByCategory, sortProducts } from '../store/actions/productActions';
import ProductItem from './ProductItem';

const ProductList = () => {
  const { filteredProducts, loading, error, searchTerm, selectedCategory, sortBy } = useSelector(state => state.products);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleSearch = (e) => {
    dispatch(searchProducts(e.target.value));
  };

  const handleFilter = (e) => {
    dispatch(filterByCategory(e.target.value));
  };

  const handleSort = (e) => {
    dispatch(sortProducts(e.target.value));
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      dispatch(deleteProduct(id));
    }
  };

  const handleEdit = (product) => {
    navigate(`/edit-product/${product.id}`);
  };

  const categories = [...new Set(filteredProducts.map(product => product.category))];

  const styles = {
    container: {
      padding: '20px',
      backgroundColor: '#121212',
      minHeight: '100vh',
      color: '#fff',
    },
    heading: {
      marginBottom: '20px',
      fontSize: '24px',
    },
    filters: {
      display: 'flex',
      gap: '15px',
      marginBottom: '20px',
      flexWrap: 'wrap',
    },
    input: {
      padding: '10px',
      borderRadius: '6px',
      border: '1px solid #444',
      backgroundColor: '#1e1e2f',
      color: '#fff',
      width: '250px',
    },
    select: {
      padding: '10px',
      borderRadius: '6px',
      border: '1px solid #444',
      backgroundColor: '#1e1e2f',
      color: '#fff',
      width: '200px',
    },
    grid: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '20px',
    },
    center: {
      textAlign: 'center',
      marginTop: '40px',
    },
    loader: {
      border: '4px solid #333',
      borderTop: '4px solid #00d4ff',
      borderRadius: '50%',
      width: '40px',
      height: '40px',
      animation: 'spin 1s linear infinite',
      margin: 'auto',
    },
    alert: {
      backgroundColor: '#ff4d4d',
      padding: '10px',
      borderRadius: '5px',
      textAlign: 'center',
    },
    info: {
      backgroundColor: '#007bff',
      padding: '10px',
      borderRadius: '5px',
      textAlign: 'center',
    }
  };

  if (loading) {
    return (
      <div style={styles.container}>
        <div style={styles.center}>
          <div style={styles.loader}></div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.container}>
        <div style={styles.alert}>
          Error: {error}
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Product List</h2>

      <div style={styles.filters}>
        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={handleSearch}
          style={styles.input}
        />

        <select value={selectedCategory} onChange={handleFilter} style={styles.select}>
          <option value="">All Categories</option>
          {categories.map(category => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>

        <select value={sortBy} onChange={handleSort} style={styles.select}>
          <option value="id">Sort by ID</option>
          <option value="price-low-high">Price: Low to High</option>
          <option value="price-high-low">Price: High to Low</option>
        </select>
      </div>

      {filteredProducts.length === 0 ? (
        <div style={styles.info}>
          No products found.
        </div>
      ) : (
        <div style={styles.grid}>
          {filteredProducts.map(product => (
            <ProductItem
              key={product.id}
              product={product}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductList;