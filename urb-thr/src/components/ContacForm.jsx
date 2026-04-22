import React, { useState } from 'react';

const ContactForm = () => {
  // Estado para capturar los datos
  const [datos, setDatos] = useState({ nombre: '', apellidos: '', email: '', asunto: '', mensaje: '' });

  const manejarCambio = (e) => {
    // CAPTURA POR TECLADO
    setDatos({ ...datos, [e.target.name]: e.target.value });
  };

  const enviarFormulario = (e) => {
    e.preventDefault();
    // MOSTRAR POR CONSOLA Y LOCALSTORAGE (Requisito examen)
    console.log("Datos enviados:", datos);
    localStorage.setItem('ultimoContacto', JSON.stringify(datos));
    alert("Mensaje capturado correctamente");
  };

  return (
    <form style={styles.form} onSubmit={enviarFormulario}>
      <div style={styles.row}>
        <div style={styles.group}>
          <label style={styles.label}>NOMBRE</label>
          <input name="nombre" onChange={manejarCambio} style={styles.input} type="text" required />
        </div>
        <div style={styles.group}>
          <label style={styles.label}>APELLIDOS</label>
          <input name="apellidos" onChange={manejarCambio} style={styles.input} type="text" required />
        </div>
      </div>
      <label style={styles.label}>EMAIL</label>
      <input name="email" onChange={manejarCambio} style={styles.input} type="email" required />
      
      <label style={styles.label}>MENSAJE</label>
      <textarea name="mensaje" onChange={manejarCambio} style={styles.textarea} rows="4" required />
      
      <button type="submit" style={styles.button}>ENVIAR MENSAJE</button>
    </form>
  );
};

const styles = {
  form: { backgroundColor: 'white', padding: '30px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' },
  row: { display: 'flex', gap: '15px', marginBottom: '15px' },
  group: { flex: 1 },
  label: { display: 'block', fontSize: '0.75rem', fontWeight: 'bold', marginBottom: '8px' },
  input: { width: '100%', padding: '10px', border: '1px solid #ddd', boxSizing: 'border-box' },
  textarea: { width: '100%', padding: '10px', border: '1px solid #ddd', boxSizing: 'border-box' },
  button: { backgroundColor: '#1a1a1a', color: 'white', padding: '15px', border: 'none', width: '100%', cursor: 'pointer', marginTop: '15px', fontWeight: 'bold' }
};

export default ContactForm;