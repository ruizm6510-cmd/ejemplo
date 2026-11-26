import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Contact from './pages/Contact';

export default function App(){
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}> {/* Ruta padre */}
        <Route index element={<Home />} /> {/* rutas hijas que se dibujan en el outlet */}
        <Route path="cursos" element={<Courses />} />
        <Route path="contacto" element={<Contact />} />
      </Route>
    </Routes>
  );
}