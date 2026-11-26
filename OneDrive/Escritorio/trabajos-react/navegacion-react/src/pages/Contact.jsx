import { useNavigate } from 'react-router-dom';

export default function Contact() {
  const navigate = useNavigate();

  /* cuando el usuario le da en enviar mensaje se ejecuta la funcion handlesubmit y suelta el mensaje y se cancela la recarga de la pagina */ 
  const handleSubmit = (e) => {
    e.preventDefault(); /* evita que la pagina se recargue por completo */
    alert('¡Mensaje enviado con éxito!');
    navigate('/');
  };

  return (
    <div>
      <h1 style={{ color: '#0f172a' }}>Contacto</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '400px' }}>
        <input type="text" placeholder="Tu Nombre" required style={{ padding: '0.5rem', border: '1px solid #cbd5e1', borderRadius: '0.25rem' }} />
        <input type="email" placeholder="Tu Correo" required style={{ padding: '0.5rem', border: '1px solid #cbd5e1', borderRadius: '0.25rem' }} />
        <textarea placeholder="Mensaje" rows="4" required style={{ padding: '0.5rem', border: '1px solid #cbd5e1', borderRadius: '0.25rem' }}></textarea>
        <button type="submit" style={{ padding: '0.75rem', backgroundColor: '#0284c7', color: '#fff', border: 'none', borderRadius: '0.25rem', cursor: 'pointer', fontWeight: 'bold' }}>
          Enviar Mensaje
        </button>
      </form>
    </div>
  );
}