import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Registro from './pages/Registro';
import Servicios from './pages/Servicios';
import Dashboard from './pages/Dashboard';
import Contacto from './pages/Contacto';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';
import AdminPanel from './pages/AdminPanel';
import QuienesSomos from './pages/QuienesSomos'; // ajusta la ruta si está en otra carpeta
import EstadoSolicitudes from './pages/EstadoSolicitudes';


function App() {
  return (
    <Router>
      <Navbar />
        <main className="flex-grow">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/servicios" element={<Servicios />} />
        <Route path="/contacto" element={<Contacto />} />
<Route path="/quienes-somos" element={<QuienesSomos />} />
<Route path="/estado-solicitudes" element={<EstadoSolicitudes />} />
    

       {/*  Ruta protegida */}
       <Route
  path="/admin"
  element={
    <PrivateRoute>
      <AdminPanel />
    </PrivateRoute>
  }
/>
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />

      </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;
