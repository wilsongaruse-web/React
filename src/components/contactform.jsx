import { useState } from 'react';
import './styles.css';

export default function ContactForm() {
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    asunto: '',
    mensaje: '',
  });
  const [estado, setEstado] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setEstado('Mensaje enviado correctamente.');
    setForm({ nombre: '', email: '', asunto: '', mensaje: '' });
  };

  return (
    <section className="contact-container">
      <h2>Formulario de Contacto</h2>
      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nombre"
          value={form.nombre}
          onChange={(e) => setForm({ ...form, nombre: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Correo electrónico"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Asunto"
          value={form.asunto}
          onChange={(e) => setForm({ ...form, asunto: e.target.value })}
          required
        />
        <textarea
          rows="4"
          placeholder="Escribe tu consulta"
          value={form.mensaje}
          onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
          required
        />
        <button type="submit" className="btn-primary">
          Enviar mensaje
        </button>
        {estado && <p>{estado}</p>}
      </form>
    </section>
  );
}