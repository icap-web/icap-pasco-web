"use client";

import { useEffect, useState } from "react";

export default function TransparenciaAdmin() {
  const [titulo, setTitulo] =
    useState("");

const [pdf, setPdf] =
  useState("");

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

  useEffect(() => {
    localStorage.setItem(
      "transparencia",
      JSON.stringify(
        documentos
      )
    );
  }, [documentos]);

  const agregarDocumento =
    () => {
      if (!titulo) return;

      const nuevo = {
  titulo,
  pdf,
  fecha:
    new Date().toLocaleDateString(),
};

      setDocumentos([
        nuevo,
        ...documentos,
      ]);

      setTitulo("");
      setPdf("");
    };


  const eliminarDocumento =
    (index: number) => {
      setDocumentos(
        documentos.filter(
          (_, i) =>
            i !== index
        )
      );
    };

  return (
    <main className="min-h-screen bg-slate-100 p-10">

      <div className="bg-[#0B2E59] text-white rounded-3xl p-8 mb-10">

        <h1 className="text-4xl font-bold">
          Portal de Transparencia
        </h1>

      </div>

      <div className="bg-white rounded-3xl shadow-xl p-8 mb-10">

        <h2 className="text-2xl font-bold mb-5">
          Nuevo Documento
        </h2>

        <input
          placeholder="Título del documento"
          value={titulo}
          onChange={(e) =>
            setTitulo(
              e.target.value
            )
          }
          className="w-full border p-4 rounded-xl"
        />
<input
  placeholder="Link del PDF"
  value={pdf}
  onChange={(e) =>
    setPdf(
      e.target.value
    )
  }
  className="w-full border p-4 rounded-xl mt-4"
/>

        <button
          onClick={
            agregarDocumento
          }
          className="mt-5 bg-[#D4AF37] px-8 py-4 rounded-xl font-bold"
        >
          Publicar Documento
        </button>

      </div>

      <div className="space-y-5">

        {documentos.map(
          (
            item,
            index
          ) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-8"
            >
              <h2 className="font-bold text-2xl text-[#0B2E59]">
                {
                  item.titulo
                }
              </h2>

              <p className="text-gray-500 mt-2">
                {
                  item.fecha
                }
              </p>
<a
  href={item.pdf}
  target="_blank"
  className="inline-block mt-4 bg-[#0B2E59] text-white px-6 py-3 rounded-xl font-bold"
>

  Ver Documento

</a>
              <button
                onClick={() =>
                  eliminarDocumento(
                    index
                  )
                }
                className="mt-5 bg-red-500 text-white px-6 py-3 rounded-xl"
              >
                Eliminar
              </button>

            </div>
          )
        )}

      </div>

    </main>
  );
}