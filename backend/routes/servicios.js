const express = require('express');
const router = express.Router();
const pool = require('../db');

// ✅ Obtener todos los servicios (para admin)
router.get('/', async (req, res) => {
  try {
const [rows] = await pool.query(`
  SELECT 
    servicios.id,
    servicios.usuario_id,
    servicios.nombre_servicio,
    servicios.descripcion,
    servicios.progreso,
    servicios.fecha_inicio,
    servicios.fecha_entrega,
    servicios.comentarios_admin,
    usuarios.correo
  FROM servicios
  JOIN usuarios ON servicios.usuario_id = usuarios.id
`);
       console.log('SERVICIOS CON CORREO:', rows); // <- agrega esta línea

    res.json(rows);
  } catch (error) {
    console.error('Error al obtener servicios:', error);
    res.status(500).json({ mensaje: 'Error al obtener servicios' });
  }
});

// Agregar un nuevo servicio
router.post('/', async (req, res) => {
  try {
    const { usuario_id, nombre_servicio, descripcion, progreso, fecha_inicio, fecha_entrega} = req.body;

    await pool.query(
      'INSERT INTO servicios (usuario_id, nombre_servicio, descripcion, progreso, fecha_inicio, fecha_entrega) VALUES (?, ?, ?, ?, ?, ?)',
      [usuario_id, nombre_servicio, descripcion, progreso, fecha_inicio, fecha_entrega]
    );

    res.status(201).json({ mensaje: 'Servicio agregado' });
  } catch (error) {
    console.error('Error al insertar servicio:', error);
    res.status(500).json({ mensaje: 'Error al insertar servicio' });
  }
});

// Obtener servicios por usuario_id (para cliente)
router.get('/:usuario_id', async (req, res) => {
  const { usuario_id } = req.params;

  try {
    const [rows] = await pool.query(
      'SELECT * FROM servicios WHERE usuario_id = ?',
      [usuario_id]
    );
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener servicios:', error);
    res.status(500).json({ mensaje: 'Error al obtener servicios' });
  }
});
/// Actualizar progreso y comentario de un servicio
router.put('/:id', async (req, res) => {
  const { id } = req.params;
  const { progreso, comentarios_admin } = req.body;

  console.log('ID del servicio:', id);
  console.log('Nuevo progreso:', progreso);
  console.log('Comentario del admin:', comentarios_admin);

  try {
    const [result] = await pool.query(
      'UPDATE servicios SET progreso = ?, comentarios_admin = ? WHERE id = ?',
      [progreso, comentarios_admin, id]
    );

    res.json({ message: 'Servicio actualizado correctamente' });
  } catch (error) {
    console.error('Error al actualizar servicio:', error);
    res.status(500).json({ error: error.message });
  }
});



// Actualizar progreso y comentario
// router.put('/:id', async (req, res) => {
//   const { id } = req.params;
//   const { progreso, comentarios_admin } = req.body;

//   try {
//     const [result] = await pool.query(
//       'UPDATE servicios SET progreso = ?, comentarios_admin = ? WHERE id = ?',
//       [progreso, comentarios_admin || '', id]
//     );

//     if (result.affectedRows === 0) {
//       return res.status(404).json({ message: 'Servicio no encontrado' });
//     }

//     res.json({ message: 'Actualización completada' });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: 'Error al actualizar el servicio' });
//   }
// });

module.exports = router;
