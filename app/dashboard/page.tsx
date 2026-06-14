"use client";

import {
  useEffect,
  useState,
} from "react";

export default function Dashboard() {

  const [totalColegiados,
    setTotalColegiados] =
    useState(0);

  const [totalNoticias,
    setTotalNoticias] =
    useState(0);

  const [totalDocs,
    setTotalDocs] =
    useState(0);

  useEffect(() => {

    const colegiados =
      JSON.parse(
        localStorage.getItem(
          "colegiados"
        ) || "[]"
      );

    const noticias =
      JSON.parse(
        localStorage.getItem(
          "noticias"
        ) || "[]"
      );

    const transparencia =
      JSON.parse(
        localStorage.getItem(
          "transparencia"
        ) || "[]"
      );

    setTotalColegiados(
      colegiados.length
    );

    setTotalNoticias(
      noticias.length
    );

    setTotalDocs(
      transparencia.length
    );

  }, []);

  return (
    <main className="min-h-screen bg-slate-100 p-10">

      {/* HEADER */}
      <div className="bg-[#0B2E59] text-white rounded-3xl p-10 mb-10">

        <h1 className="text-4xl font-bold">
          Dashboard ICAP
        </h1>

        <p className="mt-2 text-gray-200">
          Panel administrativo institucional
        </p>

      </div>

      {/* ESTADISTICAS */}
      <div className="grid md:grid-cols-3 gap-8 mb-10">

        <div className="bg-white rounded-3xl shadow-xl p-8">

          <h2 className="text-gray-500 text-lg">
            Colegiados
          </h2>

          <p className="text-5xl font-bold text-[#0B2E59] mt-4">

            {totalColegiados}

          </p>

        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8">

          <h2 className="text-gray-500 text-lg">
            Noticias
          </h2>

          <p className="text-5xl font-bold text-[#0B2E59] mt-4">

            {totalNoticias}

          </p>

        </div>

        <div className="bg-white rounded-3xl shadow-xl p-8">

          <h2 className="text-gray-500 text-lg">
            Transparencia
          </h2>

          <p className="text-5xl font-bold text-[#0B2E59] mt-4">

            {totalDocs}

          </p>

        </div>

      </div>

      {/* ACCESOS RAPIDOS */}
<div className="bg-white rounded-3xl shadow-xl p-8">

  <h2 className="text-2xl font-bold text-[#0B2E59] mb-8">

    Accesos Rápidos

  </h2>

  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

    <a
      href="/admin/noticias"
      className="bg-[#D4AF37] text-center py-5 rounded-2xl font-bold hover:scale-105 transition"
    >

      Noticias

    </a>

    <a
      href="/admin/colegiados"
      className="bg-[#D4AF37] text-center py-5 rounded-2xl font-bold hover:scale-105 transition"
    >

      Colegiados

    </a>

    <a
      href="/admin/transparencia"
      className="bg-[#D4AF37] text-center py-5 rounded-2xl font-bold hover:scale-105 transition"
    >

      Transparencia

    </a>

    <a
      href="/carnet"
      className="bg-[#D4AF37] text-center py-5 rounded-2xl font-bold hover:scale-105 transition"
    >

      Mi Carnet Digital

    </a>

  </div>

</div>

    </main>
  );
}