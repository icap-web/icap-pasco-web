"use client";

import {
  useEffect,
  useState,
} from "react";

export default function Noticias() {

  const [noticias,
    setNoticias] =
    useState<any[]>([]);

  useEffect(() => {

    const data =
      localStorage.getItem(
        "noticias"
      );

    if (data) {

      setNoticias(
        JSON.parse(data)
      );

    }

  }, []);

  return (
    <main className="min-h-screen bg-slate-100 p-10">

<a
  href="/"
  className="inline-block mb-6 bg-[#D4AF37] text-black px-6 py-3 rounded-2xl font-bold hover:scale-105 transition shadow-lg"
>

  ← Volver al Inicio

</a>
      {/* HEADER */}
      <div className="bg-[#0B2E59] text-white rounded-3xl p-10 mb-10 text-center">

        <h1 className="text-5xl font-bold">
          Noticias Institucionales
        </h1>

        <p className="mt-4 text-gray-200">
          Información oficial del ICAP
        </p>

      </div>

      {/* NOTICIAS */}
      <div className="max-w-6xl mx-auto space-y-8">

        {noticias.length === 0 ? (

          <div className="bg-white rounded-3xl shadow-lg p-10 text-center">

            <p className="text-gray-500 text-lg">

              No hay noticias publicadas

            </p>

          </div>

        ) : (

          noticias.map(
            (
              noticia,
              index
            ) => (

              <div
                key={index}
                className="bg-white rounded-3xl shadow-xl overflow-hidden"
              >

                {noticia.imagen && (

                  <img
                    src={
                      noticia.imagen
                    }
                    alt={
                      noticia.titulo
                    }
                    className="w-full h-72 object-cover"
                  />

                )}

                <div className="p-8">

                  <h2 className="text-3xl font-bold text-[#0B2E59]">

                    {
                      noticia.titulo
                    }

                  </h2>

                  <p className="text-gray-500 mt-2">

                    {
                      noticia.fecha
                    }

                  </p>

                  <p className="mt-5 text-gray-700 leading-8">

                    {
                      noticia.descripcion
                    }

                  </p>

                </div>

              </div>

            )
          )

        )}

      </div>

    </main>
  );
}