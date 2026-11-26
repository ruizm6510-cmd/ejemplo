import { NavLink } from 'react-router-dom'

export default function Navbar() {
    return (
      /* uso del nav para crear el bloque de enlances */
        <nav style={{ background: '#0f172a', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', color: '#fff'}}>
            <h2 style={{ margin: 0, color: '#38bdf8', fontSize: '1.25rem' }}>Instituto Educativo</h2>
            <div style={{ display: 'flex', gap: '1rem' }}>
              {/* usamos NavLink para saber que ruta esta activa en ese momento lo que permite cambiar el diseño o color del enlance para indicar al usuario en que pagina se encuentra */}
                <NavLink 
          to="/" 
          end 
          /* isActive es una funcion que indica si esta activo se pinta de azul y si no de blanco */ 
          style={({ isActive }) => ({ color: isActive ? '#38bdf8' : '#fff', textDecoration: 'none', fontWeight: isActive ? 'bold' : 'normal' })}
        >
          Inicio
        </NavLink>

        <NavLink 
          to="/cursos" 
          style={({ isActive }) => ({ color: isActive ? '#38bdf8' : '#fff', textDecoration: 'none', fontWeight: isActive ? 'bold' : 'normal' })}
        >
          Cursos
        </NavLink>

        <NavLink 
          to="/contacto" 
          style={({ isActive }) => ({ color: isActive ? '#38bdf8' : '#fff', textDecoration: 'none', fontWeight: isActive ? 'bold' : 'normal' })}
        >
          Contacto
        </NavLink>
            </div>
        </nav>
    );
}
