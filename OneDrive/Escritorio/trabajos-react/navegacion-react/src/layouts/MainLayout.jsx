import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

/* el objevtivo del layout es evitar la duplicacion de codigo en lugar de copiar y pegar lo mismo en cada pagina */ 
export default function MainLayout() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: 'sans-serif', margin: 0 }}>
      {/* toda la navegacion en la parte superior */}
      <Navbar />

      
      <main style={{ flex: 1, padding: '2rem', maxWidth: '900px', margin: '0 auto', width: '100%', boxSizing: 'border-box' }}>
        {/* outlet es un contendeor dinamico cuando se cambia de pagina el navbar y el footer no cambian solo cambia el contenido del centro en este caso lo que se inyecta en el outlet */}
        <Outlet />
      </main>

      {/* pie de pagina */} 
      <footer style={{ textAlign: 'center', padding: '1rem', backgroundColor: '#f1f5f9', color: '#64748b', fontSize: '0.9rem' }}>
        <p>© 2026 Instituto Educativo - Todos los derechos reservados.</p>
      </footer>
    </div>
  );
}