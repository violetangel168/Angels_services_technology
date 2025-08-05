const db = require('../db');

const crearServicio = (req, res) => {
  const { usuario_id, nombre_servicio, descripcion, progreso, fecha_inicio, fecha_entrega } = req.body;

  const query = `
    INSERT INTO servicios (usuario_id, nombre_servicio, descripcion, progreso, fecha_inicio, fecha_entrega)
    VALUES (?, ?, ?, ?, ?, ?)`;

  db.query(query, [usuario_id, nombre_servicio, descripcion, progreso, fecha_inicio, fecha_entrega], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.status(201).json({ mensaje: 'Servicio guardado correctamente' });
  });
};

const obtenerServiciosPorUsuario = (req, res) => {
  const usuario_id = req.params.usuario_id;

  const query = 'SELECT * FROM servicios WHERE usuario_id = ?';
  db.query(query, [usuario_id], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

module.exports = { crearServicio, obtenerServiciosPorUsuario };
