export default function Habilidad() {
  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-10">

      <div className="bg-white rounded-[40px] shadow-2xl p-10 max-w-2xl w-full">

        {/* TITULO */}
        <div className="text-center">

          <h1 className="text-4xl font-bold text-[#0B2E59]">
            Estado de Habilidad
          </h1>

          <p className="text-gray-500 mt-3">
            Ilustre Colegio de Abogados de Pasco
          </p>

        </div>

        {/* DATOS */}
        <div className="mt-10 space-y-6">

          <div className="bg-slate-50 p-6 rounded-2xl">
            <p className="text-gray-500 text-sm">
              Nombre Completo
            </p>

            <h2 className="font-bold text-2xl">
              JUAN PÉREZ GÓMEZ
            </h2>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl">
            <p className="text-gray-500 text-sm">
              N° Colegiatura
            </p>

            <h2 className="font-bold text-2xl">
              CAP-2026-001
            </h2>
          </div>

          <div className="bg-slate-50 p-6 rounded-2xl">
            <p className="text-gray-500 text-sm mb-3">
              Estado
            </p>

            <span className="bg-green-100 text-green-700 px-6 py-3 rounded-full font-bold text-xl">
              ABOGADO HÁBIL
            </span>
          </div>

          <div className="bg-[#0B2E59] text-white rounded-2xl p-6 text-center">
            Certificado válido institucionalmente
          </div>

        </div>

      </div>

    </main>
  );
}