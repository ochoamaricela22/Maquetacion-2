import React, { useState } from 'react'; // Paso 1: Importar useState
import Card from '../components/Card';
import './Contacto.css';

const Contacto = () => {
  // Paso 2: Crear el estado para capturar los datos del formulario
  const [datos, setDatos] = useState({
    nombre: '',
    apellidos: '',
    email: '',
    mensaje: ''
  });

  // Paso 3: Función para capturar lo que el usuario escribe (onChange)
  const manejarCambio = (e) => {
    setDatos({
      ...datos,               // Mantiene lo que ya estaba escrito
      [e.target.name]: e.target.value // Actualiza solo el campo que cambió
    });
  };

  // Paso 4: Manejar el envío y guardar en LocalStorage
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Guardar en LocalStorage (Requisito de tu examen)
    localStorage.setItem('datosContacto', JSON.stringify(datos));
    
    // Mostrar por consola (Requisito de tu examen)
    console.log("Datos capturados por teclado:", datos);
    
    alert("¡Mensaje guardado con éxito!");
  };

  return (
    <main className="contacto-main">
      <section className="contacto-header">
        <h1>CONTACTO</h1>
        <p>¿Tienes alguna pregunta? Nos encantaría escucharte</p>
      </section>

      <div className="contacto-grid">
        <aside className="contacto-info">
          <h2>INFORMACIÓN</h2>
          <Card titulo="DIRECCIÓN" contenido="Calle Urban Style 123, Madrid, España" />
          <Card titulo="TELÉFONO" contenido="+34 91 123 45 67" />
          <Card titulo="EMAIL" contenido="info@urbanthreads.com" />
          <Card titulo="HORARIO" contenido="Lun - Vie: 9:00 - 18:00" />
        </aside>

        <section className="contacto-form-container">
          <h2>ENVÍANOS UN MENSAJE</h2>
          
          <form className="contacto-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>NOMBRE</label>
              {/* Agregamos name, value y onChange */}
              <input 
                type="text" 
                name="nombre" 
                value={datos.nombre} 
                onChange={manejarCambio} 
                placeholder="Escribe tu nombre" 
                required 
              />
            </div>

            <div className="form-group">
              <label>APELLIDOS</label>
              <input 
                type="text" 
                name="apellidos" 
                value={datos.apellidos} 
                onChange={manejarCambio} 
                placeholder="Escribe tus apellidos" 
                required 
              />
            </div>

            <div className="form-group full-width">
              <label>CORREO ELECTRÓNICO</label>
              <input 
                type="email" 
                name="email" 
                value={datos.email} 
                onChange={manejarCambio} 
                placeholder="email@ejemplo.com" 
                required 
              />
            </div>

            <div className="form-group full-width">
              <label>MENSAJE</label>
              <textarea 
                name="mensaje" 
                value={datos.mensaje} 
                onChange={manejarCambio} 
                rows="5" 
                placeholder="¿En qué podemos ayudarte?" 
                required
              ></textarea>
            </div>

            <button type="submit" className="btn-enviar">
              ENVIAR MENSAJE
            </button>
          </form>
        </section>
      </div>
    </main>
  );
};

export default Contacto;