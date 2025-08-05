// pages/AdminPanel.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminPanel = () => {
  const [servicios, setServicios] = useState([]);
  const [progresos, setProgresos] = useState({});
  const [comentarios, setComentarios] = useState({});
  const [mensajes, setMensajes] = useState({});

  useEffect(() => {
    fetchServicios();
  }, []);

  const fetchServicios = async () => {
    try {
      const res = await axios.get('http://localhost:4000/servicios');
      console.log('SERVICIOS DESDE EL BACKEND:', res.data);

      setServicios(res.data);

      const progresoInicial = {};
      const comentariosInicial = {};

      res.data.forEach((servicio) => {
        progresoInicial[servicio.id] = servicio.progreso;
        comentariosInicial[servicio.id] = servicio.comentarios_admin || '';
      });

      setProgresos(progresoInicial);
      setComentarios(comentariosInicial);
    } catch (err) {
      console.error('Error al obtener servicios:', err);
    }
  };

  const handleProgresoChange = (id, nuevoProgreso) => {
    setProgresos((prev) => ({ ...prev, [id]: nuevoProgreso }));
  };

  const handleComentarioChange = (id, nuevoComentario) => {
    setComentarios((prev) => ({ ...prev, [id]: nuevoComentario }));
  };

  const actualizarProgreso = async (id) => {
    const progreso = progresos[id];
    const comentario = comentarios[id] || '';

    try {
      const response = await axios.put(`http://localhost:4000/servicios/${id}`, {
        progreso,
        comentarios_admin: comentario,
      });

      console.log('✅ Actualizado:', response.data);
      setMensajes((prev) => ({
        ...prev,
        [id]: 'Actualizado correctamente',
      }));

      setTimeout(() => {
        setMensajes((prev) => ({
          ...prev,
          [id]: '',
        }));
      }, 3000);
    } catch (error) {
      console.error('❌ Error al actualizar:', error.response?.data || error.message);
      alert('Error al actualizar');
    }
  };

  const formatearFecha = (fechaStr) => {
    if (!fechaStr) return '';
    const fecha = new Date(fechaStr);
    return fecha.toLocaleDateString('es-ES');
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Panel de Administración</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white shadow-md rounded">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2">ID</th>
              <th className="p-2">Correo</th>
              <th className="p-2">Servicio</th>
              <th className="p-2">Descripción</th>
              <th className="p-2">Inicio</th>
              <th className="p-2">Entrega</th>
              <th className="p-2">Progreso</th>
              <th className="p-2">Comentario</th>
              <th className="p-2">Acción</th>
            </tr>
          </thead>
          <tbody>
            {servicios.map((servicio) => (
              <tr key={servicio.id} className="border-t">
                <td className="p-2 text-center">{servicio.id}</td>
                <td className="p-2 text-center">{servicio.correo}</td>
                <td className="p-2 text-center">{servicio.nombre_servicio}</td>
                <td className="p-2 text-center">{servicio.descripcion}</td>
                <td className="p-2 text-center">{formatearFecha(servicio.fecha_inicio)}</td>
                <td className="p-2 text-center">{formatearFecha(servicio.fecha_entrega)}</td>
                <td className="p-2 text-center">
                  <select
                    value={progresos[servicio.id]}
                    onChange={(e) => handleProgresoChange(servicio.id, e.target.value)}
                    className="border rounded px-2 py-1"
                  >
                    <option value="Pendiente">Pendiente</option>
                    <option value="En proceso">En proceso</option>
                    <option value="Completado">Completado</option>
                       <option value="Negado">Negado</option>
                  </select>
                </td>
                <td className="p-2 text-center">
                  <input
                    type="text"
                    className="border rounded px-2 py-1 w-full"
                    placeholder="Escribe un comentario"
                    value={comentarios[servicio.id] || ''}
                    onChange={(e) => handleComentarioChange(servicio.id, e.target.value)}
                  />
                </td>
                <td className="p-2 text-center">
                  <button
                    onClick={() => actualizarProgreso(servicio.id)}
                    className="bg-blue-500 hover:bg-blue-700 text-white px-3 py-1 rounded"
                  >
                    Guardar
                  </button>
                  {mensajes[servicio.id] && (
                    <div className="text-green-600 text-sm mt-1">{mensajes[servicio.id]}</div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminPanel;
