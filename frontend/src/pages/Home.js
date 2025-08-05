import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="w-full">

      {/* SECCIÓN PRINCIPAL */}
      <div
        className="w-full h-[80vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: "url('/fondo.png')" }}
      >
        <div className="bg-white bg-opacity-80 p-8 rounded-xl text-center max-w-4xl">
          <h1 className="text-5xl font-extrabold text-black mb-4">
            Bienvenido a Angels Technology Services 
          </h1>
          <p className="text-xl font-medium text-black mb-2">
            "Construyendo tecnología a tu medida"
          </p>
          <p className="text-base text-gray-700">
            Creación y administración de software, bases de datos y apps móviles.
          </p>
        </div>
      </div>

      {/* BLOQUE INFO CON IMAGEN - ¿Quiénes somos? */}
      <div className="w-full bg-gray-100 py-16 px-6 flex flex-col md:flex-row items-center justify-center gap-10">
        <img
          src="/contenido.png"
          alt="Tecnología"
          className="w-full md:w-1/2 max-w-md rounded-xl shadow-lg"
        />
        <div className="max-w-xl text-center md:text-left">
          <h2 className="text-3xl font-bold text-purple-700 mb-4">Transformamos ideas en soluciones</h2>
          <p className="text-gray-700 text-lg">
            En Angels Services Technology nos especializamos en transformar tus ideas en soluciones tecnológicas concretas, funcionales y adaptadas a tus necesidades. Nos apasiona convertir tu visión en herramientas digitales efectivas que impulsen tu crecimiento.
            <br /><br />
            Ya sea que necesites una aplicación móvil, una base de datos robusta o un sitio web moderno y dinámico, en Angels trabajamos contigo en cada etapa del proceso: desde la conceptualización hasta la implementación y mantenimiento.
          </p>
          <Link to="/quienes-somos">
            <button className="mt-4 bg-purple-700 text-white px-6 py-2 rounded-lg hover:bg-purple-800 transition">
              Conócenos mejor
            </button>
          </Link>
        </div>
      </div>

      {/* BLOQUE SOBRE SERVICIOS */}
      <div className="w-full bg-white py-16 px-6 flex flex-col md:flex-row-reverse items-center justify-center gap-10">
        <img
          src="/servicios.png" //
          alt="Servicios"
          className="w-full md:w-1/2 max-w-md rounded-xl shadow-lg"
        />
        <div className="max-w-xl text-center md:text-left">
          <h2 className="text-3xl font-bold text-purple-700 mb-4">Servicios a tu medida</h2>
          <p className="text-gray-700 text-lg">
            Brindamos una amplia gama de servicios tecnológicos diseñados para adaptarse a tus objetivos: desarrollo de software personalizado, bases de datos eficientes, aplicaciones móviles, páginas web modernas y soluciones de ciberseguridad.
            <br /><br />
            Todo con un enfoque personalizado, profesional y centrado en resultados reales.
          </p>
          <Link to="/servicios">
            <button className="mt-4 bg-purple-700 text-white px-6 py-2 rounded-lg hover:bg-purple-800 transition">
              Ver servicios
            </button>
          </Link>
        </div>
      </div>

    </div>
  );
}

export default Home;
