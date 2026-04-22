import React from 'react';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.grid}>
        <div>
          <h4 style={styles.title}>URBAN THREADS</h4>
          <p style={styles.text}>Redefiniendo el estilo urbano con diseños minimalistas y calidad premium.</p>
        </div>
        <div>
          <h4 style={styles.title}>ENLACES</h4>
          <p style={styles.text}>Inicio<br/>Productos<br/>Contacto</p>
        </div>
        <div>
          <h4 style={styles.title}>AYUDA</h4>
          <p style={styles.text}>Guía de tallas<br/>Envíos<br/>Devoluciones<br/>FAQ</p>
        </div>
        <div>
          <h4 style={styles.title}>SÍGUENOS</h4>
          <div style={styles.social}>
            {/* Aquí irían iconos, por ahora texto para el examen */}
            <span>Twitter </span><span> Pinterest </span><span> Instagram</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: { backgroundColor: '#1a1a1a', color: 'white', padding: '50px', marginTop: '50px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' },
  title: { fontSize: '0.9rem', marginBottom: '20px', fontWeight: 'bold' },
  text: { fontSize: '0.8rem', color: '#ccc', lineHeight: '1.8' },
  social: { fontSize: '1.2rem', display: 'flex', gap: '15px' }
};

export default Footer;