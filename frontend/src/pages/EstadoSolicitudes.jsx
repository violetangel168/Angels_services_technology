import React, { useEffect, useState } from 'react';
import axios from 'axios';

const EstadoSolicitudes = () => {
  const [servicios, setServicios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchServicios = async () => {
      const usuario = JSON.parse(localStorage.getItem('usuario'));
      const token = localStorage.getItem('token');

      try {
        const response = await axios.get(`http://localhost:4000/servicios/${usuario.id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setServicios(response.data);
      } catch (err) {
        console.error('Error al obtener servicios:', err);
        setError('Error al cargar las solicitudes');
      } finally {
        setCargando(false);
      }
    };




    fetchServicios();
  }, []);

  if (cargando) return <p className="text-center mt-4">Cargando solicitudes...</p>;
  if (error) return <p className="text-center text-red-600">{error}</p>;

    const formatearFecha = (fechaStr) => {
    const fecha = new Date(fechaStr);
    return fecha.toLocaleDateString('es-ES');
  };
  return (
    <div className="p-4 max-w-4xl mx-auto bg-white shadow rounded">
      <h2 className="text-2xl font-bold mb-4 text-center">Estado de tus Solicitudes</h2>

      {servicios.length === 0 ? (
        <p className="text-center">No tienes solicitudes registradas.</p>
      ) : (
        <table className="w-full border text-sm text-center">
          <thead className="bg-gray-100">
            <tr>
              <th className="border px-2 py-2">Nombre</th>
              <th className="border px-2 py-2">Descripción</th>
              <th className="border px-2 py-2">Inicio</th>
              <th className="border px-2 py-2">Entrega</th>
              <th className="border px-2 py-2">Progreso</th>
              <th>Comentarios del Admin</th>

            </tr>
          </thead>
       <tbody>
  {servicios.map((servicio) => (
    <tr key={servicio.id}>
      <td className="border px-2 py-2">{servicio.nombre_servicio}</td>
      <td className="border px-2 py-2">{servicio.descripcion}</td>
      <td className="border px-2 py-2">{formatearFecha(servicio.fecha_inicio)}</td>
      <td className="border px-2 py-2">{formatearFecha(servicio.fecha_entrega)}</td>
      
      {/* ✅ Ahora bien colocados */}
      <td className="border px-2 py-2">{servicio.progreso || 'Sin progreso aún'}</td>
      <td className="border px-2 py-2">{servicio.comentarios_admin || 'Sin comentarios aún'}</td>
    </tr>
  ))}
</tbody>

        </table>
      )}
    </div>
  );
};

export default EstadoSolicitudes;
