const db = require('../db');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');



// REGISTRO DE USUARIO
const registrarUsuario = async (req, res) => {
  const { nombre, correo, contraseña, rol } = req.body;

  try {
    const hashedPassword = bcrypt.hashSync(contraseña, 10);

    const query = 'INSERT INTO usuarios (nombre, correo, contraseña, rol) VALUES (?, ?, ?, ?)';
    await db.query(query, [nombre, correo, hashedPassword, rol || 'cliente']);

    res.status(201).json({ mensaje: 'Usuario registrado correctamente' });
  } catch (err) {
    console.error('Error al registrar:', err);
    res.status(500).json({
      error: 'Error al registrar usuario',
      detalle: err.sqlMessage || err.message,
    });
  }
};

// LOGIN DE USUARIO
const loginUsuario = async (req, res) => {
  const { correo, contraseña } = req.body;

  try {
    const query = 'SELECT * FROM usuarios WHERE correo = ?';
    const [results] = await db.query(query, [correo]);

    if (results.length === 0) {
      return res.status(401).json({ error: 'Correo incorrecto' });
    }

    const usuario = results[0];
    const contraseñaCorrecta = bcrypt.compareSync(contraseña, usuario.contraseña);

    if (!contraseñaCorrecta) {
      return res.status(401).json({ error: 'Contraseña incorrecta' });
    }
console.log('JWT_SECRET login:', process.env.JWT_SECRET);

    const token = jwt.sign(
      { id: usuario.id, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: '2h' }
    );

    res.json({
      token,
      usuario: { id: usuario.id, nombre: usuario.nombre, rol: usuario.rol },
    });
  } catch (err) {
    console.error('Error al iniciar sesión:', err);
    res.status(500).json({ error: 'Error en el servidor' });
  }
};


module.exports = { registrarUsuario, loginUsuario };
