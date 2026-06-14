"use client";

import {
  useEffect,
  useState,
} from "react";

export default function Transparencia() {

  const [documentos,
    setDocumentos] =
    useState<any[]>([]);

  useEffect(() => {

    const data =
      localStorage.getItem(
        "transparencia"
      );

    if (data) {

      setDocumentos(
        JSON.parse(data)
      );

    }

  }, []);

  return (
    <main className="min-h-screen bg-slate-100 p-10">

      {/* BOTON */}
      <a
        href="/"
        className="inline-block mb-6 bg-[#D4AF37] text-black px-6 py-3 rounded-2xl font-bold hover:scale-105 transition shadow-lg"
      >

        ← Volver al Inicio

      </a>

      {/* HEADER */}
      <div className="bg-[#0B2E59] text-white rounded-3xl p-10 mb-10 text-center">

        <h1 className="text-5xl font-bold">
          Portal de Transparencia
        </h1>

        <p className="mt-4 text-gray-200">
          Documentos oficiales del
          ICAP
        </p>

      </div>

      {/* DOCUMENTOS */}
      <div className="max-w-5xl mx-auto space-y-6">

        {documentos.length === 0 ? (

          <div className="bg-white rounded-3xl shadow-lg p-10 text-center">

            <p className="text-gray-500 text-lg">

              No hay documentos publicados

            </p>

          </div>

        ) : (

          documentos.map(
            (
              item,
              index
            ) => (

              <div
                key={index}
                className="bg-white rounded-3xl shadow-xl p-8"
              >

                <h2 className="text-2xl font-bold text-[#0B2E59]">

                  {
                    item.titulo
                  }

                </h2>

                <p className="text-gray-500 mt-2">

                  Publicado:
                  {" "}
                  {
                    item.fecha
                  }

                </p>

                <a
                  href={item.pdf}
                  target="_blank"
                  className="inline-block mt-5 bg-[#0B2E59] text-white px-6 py-3 rounded-xl font-bold hover:scale-105 transition"
                >

                  Ver Documento PDF

                </a>

              </div>

            )
          )

        )}

      </div>

    </main>
  );
}