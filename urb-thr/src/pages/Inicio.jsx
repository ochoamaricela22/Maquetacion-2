import React from 'react';
import Hero from '../components/Hero'; // Importamos el nuevo componente
import './Inicio.css';

const Inicio = () => {
  return (
    <div className="inicio-container">
      {/* Usamos el componente Hero enviándole la información por Props */}
      <Hero 
        titulo="URBAN THREADS" 
        subtitulo="Redefiniendo el estilo urbano con diseños minimalistas." 
      />

      <section className="intro-text">
        <h2>CALIDAD PREMIUM</h2>
        <p>
          Nuestra marca se enfoca en ofrecer prendas duraderas con un estilo 
          que destaca en la ciudad. Menos es más.
        </p>
      </section>
    </div>
  );
};

export default Inicio;