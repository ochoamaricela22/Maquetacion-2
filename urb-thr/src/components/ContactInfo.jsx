import React from 'react';

const ContactInfo = ({ icono, titulo, detalle }) => {
  return (
    <div style={styles.container}>
      <div style={styles.iconBox}>{icono}</div>
      <div>
        <h4 style={styles.title}>{titulo}</h4>
        <p style={styles.text}>{detalle}</p>
      </div>
    </div>
  );
};

const styles = {
  container: { display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '25px' },
  iconBox: {
    backgroundColor: '#1a1a1a',
    color: 'white',
    width: '40px',
    height: '40px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '1.2rem'
  },
  title: { fontSize: '0.9rem', fontWeight: 'bold', margin: '0 0 5px 0', textTransform: 'uppercase' },
  text: { fontSize: '0.85rem', color: '#555', margin: 0, whiteSpace: 'pre-line' }
};

export default ContactInfo;