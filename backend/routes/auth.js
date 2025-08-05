const express = require('express');
const router = express.Router();
const db = require('../db');
const { registrarUsuario, loginUsuario } = require('../controllers/authController');

router.post('/registro', registrarUsuario);
router.post('/login', loginUsuario);

module.exports = router;