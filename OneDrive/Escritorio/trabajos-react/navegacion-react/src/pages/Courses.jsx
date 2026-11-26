import { useNavigate } from 'react-router-dom';

export default function Courses() {
  const navigate = useNavigate();
/* un arreglo de datos con la informacion de cada curso */
  const cursos = [
    { id: 1, nombre: 'Desarrollo Web Full Stack', duracion: '6 meses' },
    { id: 2, nombre: 'Python y Data Science', duracion: '4 meses' },
    { id: 3, nombre: 'Diseño UX/UI', duracion: '3 meses' }
  ];

  return (
    <div>
      <h1 style={{ color: '#e5e6e6' }}>Nuestros Cursos</h1>
      <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
        {/* metodo map para recorrer el arreglo y transformar cada elemento en un bloque de interfaz */}
        {cursos.map(c => (
          /* key=id es un identificador unico para cada elemento de la lista para saber que tarjeta de actualizar o eliminar de forma eficiente */
          <div key={c.id} style={{ border: '5px solid #1164c9', padding: '1rem', borderRadius: '0.5rem', backgroundColor: '#f2e9e9' }}>
            <h3>{c.nombre}</h3>
            <p style={{ color: '#000000' }}>Duración: {c.duracion}</p>
            <button 
              onClick={() => navigate('/contacto')} /* redirecion con usenavigate */
              style={{ padding: '0.5rem 1rem', backgroundColor: '#0f172a', color: '#fff', border: 'none', borderRadius: '0.25rem', cursor: 'pointer' }}
            >
              Solicitar Información
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}