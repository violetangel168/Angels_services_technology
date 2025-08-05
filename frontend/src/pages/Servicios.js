import React from 'react';
import { useNavigate } from 'react-router-dom';

function Servicios() {
  const navigate = useNavigate();

  const servicios = [
    {
      titulo: 'Bases de Datos',
      descripcion: 'Creación, gestión y optimización de bases de datos seguras y eficientes.',
      icono: '🗄️',
    },
    {
      titulo: 'Aplicaciones Móviles',
      descripcion: 'Desarrollo de apps personalizadas para Android y iOS.',
      icono: '📱',
    },
    {
      titulo: 'Páginas Web',
      descripcion: 'Diseño y desarrollo de sitios web modernos y funcionales.',
      icono: '💻',
    },
    {
      titulo: 'Software para PC',
      descripcion: 'Programación de soluciones de escritorio para diversas necesidades.',
      icono: '🧠',
    },
    {
      titulo: 'Ciberseguridad',
      descripcion: 'Protección de sistemas y datos con herramientas avanzadas de seguridad.',
      icono: '🛡️',
    },
  ];

  const handleServicioClick = () => {
    const usuario = JSON.parse(localStorage.getItem('usuario'));

    if (!usuario) {
      alert('Debes iniciar sesión para solicitar un servicio, sino tienes cuenta reguistrarte.');
      navigate('/login');
      return;
    }

    if (usuario.rol === 'cliente') {
      navigate('/dashboard');
    } else {
      alert('Solo los clientes pueden solicitar servicios, inicie seccion o registrese.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-100 py-16 px-6">
      <h1 className="text-4xl font-bold text-center text-purple-700 mb-12">Nuestros Servicios</h1>
      
      <div className="max-w-6xl mx-auto grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {servicios.map((servicio, index) => (
          <div
            key={index}
            onClick={handleServicioClick}
            className="bg-white cursor-pointer hover:bg-purple-50 shadow-md hover:shadow-xl transition-all rounded-2xl p-6 text-center"
          >
            <div className="text-5xl mb-4">{servicio.icono}</div>
            <h3 className="text-xl font-semibold text-purple-800 mb-2">{servicio.titulo}</h3>
            <p className="text-gray-600 text-md">{servicio.descripcion}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Servicios;
