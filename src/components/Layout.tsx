import { Link, Outlet, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

export default function Layout() {
  const navigate = useNavigate();
  // Cierre de sesión manual: borra el token y vuelve al login
  const logout = () => { authService.logout(); navigate('/login'); };
  return (
    <>
      <nav className="bg-gray-900 text-white p-4 flex justify-between items-center">
        <div className="flex gap-4 items-center">
          <b>BibliotecaActiva</b>
          <Link to="/dashboard">Materiales</Link>
          <Link to="/my-loans">Mis préstamos</Link>
        </div>
        <button className="btn" onClick={logout}>Cerrar sesión</button>
      </nav>
      <main className="max-w-4xl mx-auto p-5"><Outlet /></main>
    </>
  );
}
