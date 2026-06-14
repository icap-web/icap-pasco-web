export default function Servicios() {
  return (
    <main className="min-h-screen p-20">
<a
  href="/"
  className="inline-flex items-center gap-2 bg-[#0B2E59] text-white px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition mb-8"
>
  ← Volver al Inicio
</a>
      <h1 className="text-5xl font-bold text-[#0B2E59]">
        Servicios Institucionales
      </h1>

      <div className="grid md:grid-cols-3 gap-8 mt-10">

        {[
          "Carnet Digital",
          "Certificados",
          "Mesa de Partes",
          "Estado de Habilidad",
          "Biblioteca Jurídica",
          "Convenios",
        ].map((item) => (
          <div
            key={item}
            className="bg-white shadow-lg rounded-3xl p-10"
          >
            <h3 className="font-bold text-2xl">
              {item}
            </h3>
          </div>
        ))}

      </div>
    </main>
  );
}