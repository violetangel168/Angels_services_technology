import React from 'react';

function Footer() {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-12">
      <div className="container mx-auto px-4 text-center text-sm">
        <p>&copy; {new Date().getFullYear()} Angels Technology Services. Todos los derechos reservados.</p>
        <p className="mt-1">Desarrollo de software | Bases de datos | Apps móviles | Ciberseguridad</p>
      </div>
    </footer>
  );
}

export default Footer;
