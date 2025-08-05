import React, { useState } from 'react';
import axios from 'axios';

const AgregarServicio = () => {
  const [nombreServicio, setNombreServicio] = useState('');
  const [descripcion, setDescripcion] = useState('');
  const [fechaInicio, setFechaInicio] = useState('');
  const [fechaEntrega, setFechaEntrega] = useState('');
const [mensaje, setMensaje] = useState('');
const [tipoMensaje, setTipoMensaje] = useState(''); // 'exito' o 'error'

const handleSubmit = async (e) => {
  e.preventDefault();

  // Validar fechas
  if (new Date(fechaEntrega) <= new Date(fechaInicio)) {
    setMensaje('La fecha de entrega debe ser posterior a la fecha de inicio');
    setTipoMensaje('error');
    return;
  }

  const token = localStorage.getItem('token');
  const usuario = JSON.parse(localStorage.getItem('usuario'));

  try {
    await axios.post(
      'http://localhost:4000/servicios',
      {
        usuario_id: usuario.id,
        nombre_servicio: nombreServicio,
        descripcion,
        progreso: 'Pendiente',
        fecha_inicio: fechaInicio,
        fecha_entrega: fechaEntrega,
      },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    // Limpiar campos
    setNombreServicio('');
    setDescripcion('');
    setFechaInicio('');
    setFechaEntrega('');

    // Mostrar mensaje de éxito
    setMensaje('Solicitud enviada con éxito');
    setTipoMensaje('exito');
  } catch (err) {
    console.error('Error al enviar la solicitud:', err);
    setMensaje('Error al enviar la solicitud');
    setTipoMensaje('error');
  }
};


  return (
    <div className="p-4 max-w-xl mx-auto bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4 text-center">Solicitar Servicio</h2>
{mensaje && (
  <div
    className={`mb-4 p-3 rounded text-center ${
      tipoMensaje === 'exito' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
    }`}
  >
    {mensaje}
  </div>
)}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="block font-semibold">Nombre del Servicio</label>
          <input
            type="text"
            className="w-full border px-3 py-2 rounded"
            value={nombreServicio}
            onChange={(e) => setNombreServicio(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="block font-semibold">Descripción</label>
          <textarea
            className="w-full border px-3 py-2 rounded"
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            rows={4}
            required
          ></textarea>
        </div>

        <div className="mb-3">
          <label className="block font-semibold">Fecha de inicio</label>
          <input
            type="date"
            className="w-full border px-3 py-2 rounded"
            value={fechaInicio}
            onChange={(e) => setFechaInicio(e.target.value)}
            required
          />
        </div>

        <div className="mb-4">
          <label className="block font-semibold">Fecha de entrega</label>
          <input
            type="date"
            className="w-full border px-3 py-2 rounded"
            value={fechaEntrega}
            onChange={(e) => setFechaEntrega(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
        >
          Enviar Solicitud
        </button>
      </form>
    </div>
  );
};

export default AgregarServicio;
