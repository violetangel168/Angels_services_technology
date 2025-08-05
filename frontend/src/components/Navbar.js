import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { estaAutenticado, cerrarSesion, getUsuario } from '../utils/auth';

function Navbar() {
  const [usuario, setUsuario] = useState(getUsuario());
  const navigate = useNavigate();
  const location = useLocation(); // detecta cambio de ruta

  // Actualiza el estado del usuario cada vez que cambia la ruta
  useEffect(() => {
    setUsuario(getUsuario());
  }, [location]);

  const salir = () => {
    cerrarSesion();
    setUsuario(null); // limpia el estado local
    navigate('/login');
  };

  return (
    <nav className="bg-blue-600 text-white py-4 shadow-md">
      <div className="container mx-auto px-4 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
        <img src="/logo.png" alt="Logo" className="h-10 w-10" /> {/* Asegúrate que esté en /public */}
        <span className="text-xl font-bold text-black-700">Angels Technology Services</span>
      </Link>
        <ul className="flex space-x-6 text-sm sm:text-base">
          <li><Link to="/" className="hover:text-gray-200">Inicio</Link></li>
          <li><Link to="/servicios" className="hover:text-gray-200">Servicios</Link></li>
          <li><Link to="/contacto" className="hover:text-gray-200">Contacto</Link></li>
<Link to="/quienes-somos" className="hover:underline">
  Quiénes somos
</Link>

          {usuario ? (
            <>
              {usuario.rol === 'admin' ? (
                <li><Link to="/admin" className="hover:text-gray-200">Panel Admin</Link></li>
              ) : (
                <li><Link to="/dashboard" className="hover:text-gray-200">Panel del cliente</Link></li>
              )}
              <li>
                <button onClick={salir} className="hover:text-gray-200">Cerrar sesión</button>
              </li>
            </>
          ) : (
            <>
              <li><Link to="/login" className="hover:text-gray-200">Iniciar sesión</Link></li>
              {/* <li><Link to="/registro" className="hover:text-gray-200">Registro</Link></li> */}
            </>
          )}
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
