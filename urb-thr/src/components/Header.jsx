import React from 'react';

const Header = ({ setPagina }) => {
  return (
    <header style={styles.header}>
      {/* Logo de la marca */}
      <div style={styles.logo}>URBAN THREADS</div>

      {/* Menú de navegación */}
      <nav style={styles.nav}>
        <button onClick={() => setPagina('inicio')} style={styles.navLink}>
          Inicio
        </button>
        <button onClick={() => setPagina('producto')} style={styles.navLink}>
          Productos
        </button>
        <button onClick={() => setPagina('contacto')} style={styles.navLinkActive}>
          Contacto
        </button>
      </nav>
    </header>
  );
};

// Estilos para que el diseño sea idéntico al original
const styles = {
  header: {
    backgroundColor: '#111', // Negro puro
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '15px 50px',
    color: 'white',
    fontFamily: 'Arial, sans-serif'
  },
  logo: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    letterSpacing: '2px'
  },
  nav: {
    display: 'flex',
    gap: '20px'
  },
  navLink: {
    backgroundColor: 'transparent',
    border: 'none',
    color: 'white',
    cursor: 'pointer',
    fontSize: '0.9rem',
    padding: '5px 10px',
    textTransform: 'uppercase'
  },
  navLinkActive: {
    backgroundColor: 'transparent',
    border: '1px solid white', // El recuadro blanco que aparece en tu imagen
    color: 'white',
    cursor: 'pointer',
    fontSize: '0.9rem',
    padding: '5px 15px',
    textTransform: 'uppercase'
  }
};

export default Header;