import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { authService } from '../services/authService';

// Clase del enlace del menú: resalta la ruta activa
const navClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? 'font-semibold underline' : 'hover:underline';

export default function Layout() {
  const navigate = useNavigate();
  // Cierre de sesión manual: borra el token y vuelve al login
  const logout = () => { authService.logout(); navigate('/login'); };
  return (
    <>
      <nav className="bg-gray-900 text-white p-4 flex justify-between items-center">
        <div className="flex gap-5 items-center">
          <b className="text-lg">BibliotecaActiva</b>
          <NavLink className={navClass} to="/dashboard">Materiales</NavLink>
          <NavLink className={navClass} to="/my-loans">Mis préstamos</NavLink>
        </div>
        <button className="btn" onClick={logout}>Cerrar sesión</button>
      </nav>
      <main className="max-w-4xl mx-auto p-5"><Outlet /></main>
    </>
  );
}
