import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getUsuario, cerrarSesion } from '../utils/auth';
import useAuth from '../hooks/useAuth'; // ✅ Faltaba esta importación
import AgregarServicio from './AgregarServicio';

const Dashboard = () => {
  const navigate = useNavigate();
  const { usuario, isLogged } = useAuth();

  const salir = () => {
    cerrarSesion();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-12">
      {/* Encabezado */}
      <div className="bg-white rounded-lg shadow p-6 mb-8">
        <h2 className="text-3xl font-bold text-blue-700 mb-2">Panel del Cliente</h2>
        <p className="text-gray-700 text-lg">
          Bienvenido, <span className="font-semibold">{usuario?.nombre}</span> 👋
        </p>
        <p className="text-sm text-gray-500">Rol: {usuario?.rol}</p>
      </div>

      {/* Sección informativa */}
      <div className="bg-blue-100 border-l-4 border-blue-600 text-blue-900 p-4 rounded mb-8 shadow-sm">
        <h3 className="text-xl font-semibold mb-1">¿Cómo funciona la solicitud de servicios?</h3>
        <ul className="list-disc pl-6 text-sm leading-relaxed">
          <li>Llene el formulario con los detalles del servicio que desea.</li>
          <li>Su solicitud será revisada por nuestro equipo técnico.</li>
          <li>Le responderemos entre <strong>3 a 7 días laborables</strong>.</li>
          <li>Puede realizar tantas solicitudes como necesite.</li>
        </ul>
      </div>

      {/* Formulario de solicitud */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <AgregarServicio />

      <p className="mt-4 text-sm text-gray-600 border-t pt-4 text-center">
    <strong>Nota:</strong> Su solicitud será evaluada cuidadosamente por nuestro equipo técnico y recibirá una respuesta en un plazo estimado de <span className="font-medium text-blue-700">3 a 7 días laborables</span>.
  </p>
      </div>


      {/* Enlace a estado de solicitudes */}
      {isLogged && (
        <div className="mb-6 text-center">
          <Link
            to="/estado-solicitudes"
            className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full transition duration-200"
          >
            Ver mis solicitudes
          </Link>
        </div>
      )}

      {/* Botón de salir */}
      <div className="text-center">
        <button
          onClick={salir}
          className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-full transition duration-200"
        >
          Cerrar sesión
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
