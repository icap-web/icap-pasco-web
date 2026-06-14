export default function Contacto() {
  return (
    <main className="min-h-screen p-20">

<a
  href="/"
  className="inline-flex items-center gap-2 bg-[#0B2E59] text-white px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition mb-8"
>
  ← Volver al Inicio
</a>

      <h1 className="text-5xl font-bold text-[#0B2E59]">
        Contacto
      </h1>

      <div className="mt-10 bg-white p-10 rounded-3xl shadow-xl max-w-2xl">

        <input
          placeholder="Nombre"
          className="border p-4 rounded-xl w-full mb-4"
        />

        <input
          placeholder="Correo"
          className="border p-4 rounded-xl w-full mb-4"
        />

        <textarea
          placeholder="Mensaje"
          className="border p-4 rounded-xl w-full h-40"
        />

        <button className="bg-[#D4AF37] px-8 py-4 rounded-xl font-bold mt-5">
          Enviar
        </button>

      </div>

    </main>
  );
}