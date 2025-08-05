import React, { useState } from 'react';
import API from '../services/api';
import { useNavigate } from 'react-router-dom';




const Registro = () => {
  const [datos, setDatos] = useState({
    nombre: '',
    correo: '',
    contraseña: '',
    rol: 'cliente',
  });
const navigate = useNavigate();

  const handleChange = (e) => {
    setDatos({ ...datos, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  console.log('Datos a enviar:', datos); // 👈
  try {
    await API.post('/auth/registro', datos);
    alert('Usuario registrado con éxito');
    navigate('/login'); 
  } catch (err) {
    console.error('Detalles del error:', err.response?.data || err.message);
    alert(`Error al registrar usuario: ${err.response?.data?.error || err.message}`);
  }
};


  return (
    <>
      
      <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
          <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Registro de Usuario</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Nombre</label>
              <input
                name="nombre"
                placeholder="Tu nombre"
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Correo electrónico</label>
              <input
                name="correo"
                type="email"
                placeholder="tuemail@example.com"
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded-md"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Contraseña</label>
              <input
                name="contraseña"
                type="password"
                placeholder="********"
                onChange={handleChange}
                className="w-full mt-1 p-2 border rounded-md"
              />
            </div>
            <div>
             <input type="hidden" name="rol" value="cliente" />

            </div>
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">
              Registrarse
            </button>
          </form>
        </div>
      </div>
    
    </>
  );
};

export default Registro;
