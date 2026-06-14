"use client";


import {
  useEffect,
  useState,
} from "react";

export default function Colegiados() {
  const [busqueda,
    setBusqueda] =
    useState("");

  const [colegiados,
    setColegiados] =
    useState<any[]>([]);

  useEffect(() => {
    const data =
      localStorage.getItem(
        "colegiados"
      );

    if (data) {
      setColegiados(
        JSON.parse(data)
      );
    }
  }, []);

  const resultados =
  colegiados.filter(
    (item) => {

      const texto =
        busqueda.toLowerCase();

      return (
        item.nombre
          ?.toLowerCase()
          .includes(texto) ||

        item.dni
          ?.toString()
          .includes(busqueda) ||

        item.colegiatura
          ?.toLowerCase()
          .includes(texto)
      );
    }
  );

  return (
    <main className="min-h-screen bg-slate-100 p-10">

      <a
  href="/"
  className="inline-flex items-center gap-2 bg-[#0B2E59] text-white px-6 py-3 rounded-2xl shadow-lg hover:scale-105 transition mb-8"
>
  ← Volver al Inicio
</a>

      <div className="bg-[#0B2E59] text-white rounded-3xl p-10 mb-10 text-center">

        <h1 className="text-4xl font-bold">
          Consulta de
          Colegiados
        </h1>

      </div>

      <div className="bg-white rounded-3xl shadow-xl p-8 mb-10 max-w-3xl mx-auto">

        <input
          type="text"
          placeholder="Buscar por nombre, DNI o colegiatura"
          value={
            busqueda
          }
          onChange={(e) =>
            setBusqueda(
              e.target.value
            )
          }
          className="w-full border p-5 rounded-xl"
        />

      </div>

      <div className="space-y-6 max-w-4xl mx-auto">

        {busqueda.trim() !== "" && (

  resultados.length > 0 ? (

    resultados.map(
      (
        item,
        index
      ) => (

        <div
          key={index}
          className="bg-white rounded-3xl shadow-lg p-8"
        >

          <h2 className="font-bold text-2xl text-[#0B2E59]">
            {item.nombre}
          </h2>

          <p>
            DNI: {item.dni}
          </p>

          <p>
            Colegiatura: {item.colegiatura}
          </p>

          <span
            className={`mt-3 inline-block px-5 py-2 rounded-full font-bold ${
              item.estado === "HÁBIL"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {item.estado}
          </span>

        </div>

      )
    )

  ) : (

    <div className="bg-white rounded-3xl shadow-lg p-10 text-center">

      <p className="text-red-600 font-semibold text-lg">
        No se encontraron colegiados
      </p>

    </div>

  )

)}

      </div>

    </main>
  );
}