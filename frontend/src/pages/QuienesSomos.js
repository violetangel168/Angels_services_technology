import React from 'react';

function QuienesSomos() {
  return (
    <div className="bg-gradient-to-b from-purple-100 to-white min-h-screen py-16 px-6">
      <div className="max-w-6xl mx-auto space-y-16">
      {/* QUIÉNES SOMOS */}
        <div className="flex flex-col md:flex-row items-center bg-white shadow-md rounded-lg p-8">
          <img
            src="/quienes-somos.jpg"
            alt="Quiénes somos"
            className="w-full md:w-1/2 rounded-lg mb-6 md:mb-0 md:mr-6 object-cover h-64"
          />
          <div>
            <h2 className="text-2xl font-semibold text-purple-700 mb-2">¿Quiénes somos?</h2>
            <p className="text-gray-700">
              Somos una empresa dedicada a ofrecer soluciones tecnológicas integrales. Nuestro objetivo es apoyar a empresas y emprendedores en su transformación digital mediante servicios innovadores y personalizados, que les permitan optimizar procesos, mejorar su presencia en línea y fortalecer su seguridad informática.
            </p>
          </div>
        </div>

        {/* MISIÓN */}
        <div className="flex flex-col md:flex-row items-center gap-8 bg-white shadow-xl rounded-2xl p-8">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-purple-800 mb-4">Misión</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              Brindar servicios tecnológicos eficientes, personalizados y de alta calidad, adaptados a las necesidades de cada cliente, 
              mediante procesos claros y un equipo comprometido que garantice resultados reales.
            </p>
          </div>
          <img
            src="/mision.jpg"
            alt="Misión"
            className="md:w-1/2 rounded-xl shadow-lg object-cover h-64 w-full"
          />
        </div>

        {/* VISIÓN */}
        <div className="flex flex-col-reverse md:flex-row items-center gap-8 bg-white shadow-xl rounded-2xl p-8">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-purple-800 mb-4">Visión</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              Ser una empresa líder en soluciones tecnológicas innovadoras, reconocida por su calidad, compromiso y excelencia. 
              Queremos contribuir activamente al crecimiento digital de nuestros clientes.
            </p>
          </div>
          <img
            src="/vision.jpg"
            alt="Visión"
            className="md:w-1/2 rounded-xl shadow-lg object-cover h-64 w-full"
          />
        </div>

        {/* VALORES */}
        <div className="flex flex-col md:flex-row items-center gap-8 bg-white shadow-xl rounded-2xl p-8">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-purple-800 mb-4">Valores</h2>
            <ul className="list-disc pl-5 text-gray-700 leading-relaxed text-lg space-y-1">
              <li>Responsabilidad</li>
              <li>Confianza</li>
              <li>Honestidad</li>
              <li>Lealtad</li>
            </ul>
          </div>
          <img
            src="/valores.jpg"
            alt="Valores"
            className="md:w-1/2 rounded-xl shadow-lg object-cover h-64 w-full"
          />
        </div>

        {/* HISTORIA */}
        <div className="flex flex-col-reverse md:flex-row items-center gap-8 bg-white shadow-xl rounded-2xl p-8">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-purple-800 mb-4">Historia de Angels Technology Services</h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              Angels Technology Services nació como el sueño de un proyecto universitario, con una visión clara: transformar la manera en que las pequeñas empresas y universidades acceden a la tecnología.
              Durante una etapa académica, se presentó la idea de crear una empresa que ofreciera servicios tecnológicos personalizados, eficientes y de alta calidad, enfocada especialmente en aquellos sectores que muchas veces carecen del soporte tecnológico adecuado.
  
              Con el tiempo, lo que comenzó como una propuesta en papel se convirtió en una misión real. Detectamos una necesidad constante: pequeñas organizaciones y centros educativos enfrentaban grandes desafíos para implementar soluciones tecnológicas adaptadas a sus necesidades.
              <br /><br />
              Así nació Angels Technology Services, con el compromiso de brindar no solo herramientas, sino también acompañamiento y soluciones integrales en software, bases de datos, aplicaciones móviles y sistemas de gestión digital.
      
              Desde entonces, nos hemos enfocado en desarrollar proyectos a medida, con una atención cercana y una ética de trabajo basada en la confianza, la innovación y la mejora continua. Hoy, seguimos creciendo con la misma pasión que nos impulsó desde el primer día: ayudar a nuestros clientes a alcanzar su máximo potencial a través de la tecnología.
            </p>
          </div>
          <img
            src="/historia.jpg"
            alt="Historia"
            className="md:w-1/2 rounded-xl shadow-lg object-cover h-64 w-full"
          />
        </div>
      </div>
    </div>
  );
}

export default QuienesSomos;
