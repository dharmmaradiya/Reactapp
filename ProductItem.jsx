import React from 'react';

const ProductItem = ({ product, onDelete, onEdit }) => {

  const styles = {
    container: {
      width: '300px',
      margin: '15px',
    },
    card: {
      backgroundColor: '#1e1e2f',
      borderRadius: '12px',
      padding: '15px',
      color: '#fff',
      boxShadow: '0 4px 10px rgba(0,0,0,0.3)',
      height: '100%',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      transition: '0.3s',
    },
    title: {
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '5px',
    },
    subtitle: {
      fontSize: '14px',
      color: '#aaa',
      marginBottom: '10px',
    },
    image: {
      width: '100%',
      height: '180px',
      objectFit: 'cover',
      borderRadius: '8px',
      marginBottom: '10px',
    },
    text: {
      fontSize: '14px',
      marginBottom: '10px',
    },
    price: {
      color: '#00d4ff',
      fontWeight: 'bold',
    },
    buttonGroup: {
      display: 'flex',
      justifyContent: 'space-between',
      marginTop: '10px',
    },
    editBtn: {
      backgroundColor: '#00d4ff',
      border: 'none',
      padding: '6px 10px',
      borderRadius: '5px',
      cursor: 'pointer',
      color: '#000',
      fontSize: '12px',
    },
    deleteBtn: {
      backgroundColor: '#ff4d4d',
      border: 'none',
      padding: '6px 10px',
      borderRadius: '5px',
      cursor: 'pointer',
      color: '#fff',
      fontSize: '12px',
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div>
          <div style={styles.title}>{product.title}</div>
          <div style={styles.subtitle}>{product.category}</div>

          <img src={product.image} alt={product.title} style={styles.image} />

          <div style={styles.text}>
            <div style={styles.price}>Price: ₹ {product.price}</div>
            <p>{product.description}</p>
          </div>
        </div>

        <div style={styles.buttonGroup}>
          <button style={styles.editBtn} onClick={() => onEdit && onEdit(product)}>
            Edit
          </button>
          <button style={styles.deleteBtn} onClick={() => onDelete(product.id)}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductItem;