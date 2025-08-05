const express = require('express');
const cors = require('cors');
const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());

// ✅ IMPORTA el archivo de rutas
const servicioRoutes = require('./routes/servicios');

// ✅ USA el router correctamente
app.use('/', servicioRoutes); // O usa '/api' si prefieres

// ✅ Arranca el servidor
app.listen(4000, () => {
  console.log('Servidor corriendo en http://localhost:4000');
});
