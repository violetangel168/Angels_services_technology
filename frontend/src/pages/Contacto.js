import React from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaClock, FaInstagram } from 'react-icons/fa';

function Contacto() {
  return (
    <div className="min-h-screen bg-gray-100 px-4 py-10">
      <h1 className="text-4xl font-extrabold text-center text-blue-700 mb-8">
        Contáctanos
      </h1>
      <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-lg space-y-6">
        <div className="flex items-center space-x-4">
          <FaEnvelope className="text-blue-500 text-xl" />
          <p className="text-gray-800"><strong>Email:</strong> angelstechnologyservices96@gmail.com</p>
        </div>

        <div className="flex items-center space-x-4">
          <FaMapMarkerAlt className="text-blue-500 text-xl" />
          <p className="text-gray-800"><strong>Ubicación:</strong> Santo Domingo, República Dominicana</p>
        </div>

        <div className="flex items-center space-x-4">
          <FaClock className="text-blue-500 text-xl" />
          <p className="text-gray-800"><strong>Horario:</strong> Lunes a Viernes, 9:00 AM - 6:00 PM</p>
        </div>

        <div className="flex items-center space-x-4">
          <FaInstagram className="text-pink-500 text-xl" />
          <a
            href="https://www.instagram.com/angelstechnologyservices40/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            @angelstechnologyservices
          </a>
        </div>
      </div>
    </div>
  );
}

export default Contacto;
