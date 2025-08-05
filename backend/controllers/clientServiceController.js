const db = require('../db');

exports.assignService = (req, res) => {
  const { user_id, service_id, status, start_date, end_date } = req.body;
  const sql = 'INSERT INTO client_services (user_id, service_id, status, start_date, end_date) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [user_id, service_id, status || 'pendiente', start_date, end_date], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Servicio asignado al cliente' });
  });
};

exports.getClientServices = (req, res) => {
  const userId = req.params.userId;
  const sql = `SELECT cs.id, s.name, cs.status, cs.start_date, cs.end_date
               FROM client_services cs
               JOIN services s ON cs.service_id = s.id
               WHERE cs.user_id = ?`;
  db.query(sql, [userId], (err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

exports.updateStatus = (req, res) => {
  const id = req.params.id;
  const { status } = req.body;
  const sql = 'UPDATE client_services SET status = ? WHERE id = ?';
  db.query(sql, [status, id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: 'Estado actualizado' });
  });
};