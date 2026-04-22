import React from 'react';

const Card = ({ titulo, contenido }) => {
  return (
    <div style={styles.cardItem}>
      <div style={styles.textBox}>
        <h3 style={styles.h3}>{titulo}</h3>
        <p style={styles.p}>{contenido}</p>
      </div>
    </div>
  );
};

// Estilos básicos y limpios para el examen
const styles = {
  cardItem: {
    marginBottom: '25px',
    padding: '10px 0',
    borderBottom: '1px solid #f0f0f0', // Una línea sutil para separar información
  },
  textBox: {
    display: 'flex',
    flexDirection: 'column',
  },
  h3: {
    fontSize: '0.85rem',
    fontWeight: 'bold',
    margin: '0 0 5px 0',
    color: '#111',
    letterSpacing: '1px',
    textTransform: 'uppercase'
  },
  p: {
    fontSize: '0.95rem',
    margin: 0,
    color: '#555',
    lineHeight: '1.4'
  }
};

export default Card;