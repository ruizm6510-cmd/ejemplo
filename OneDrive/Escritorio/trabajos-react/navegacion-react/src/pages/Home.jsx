import { useNavigate } from 'react-router-dom';

export default function Home() {
  /* uso del hook de react router para la navegacion */
  const navigate = useNavigate();

  return (
    <div>
      <h1 style={{ color: '#ced2dc' }}>Bienvenido al Instituto Educativo</h1>
      <p style={{ color: '#7ba0d4', fontSize: '1.1rem' }}>
        Inicia tu etapa con nosotros
      </p>
      {/* boton que redirige a la ruta /cursos */}
      <button 
        onClick={() => navigate('/cursos')}
        style={{ padding: '0.75rem 1.5rem', backgroundColor: '#0284c7', color: '#fff', border: 'none', borderRadius: '0.375rem', cursor: 'pointer', marginTop: '1rem', fontWeight: 'bold' }}
      >
        Ver Cursos Disponibles
      </button>
    </div>
  );
}