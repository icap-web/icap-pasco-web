"use client";

import {
  useEffect,
  useState,
} from "react";

export default function AdminNoticias() {

  const [titulo,
    setTitulo] =
    useState("");

  const [descripcion,
    setDescripcion] =
    useState("");

  const [imagen,
    setImagen] =
    useState("");

  const [noticias,
    setNoticias] =
    useState<any[]>([]);

  // CARGAR NOTICIAS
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

  // GUARDAR NOTICIAS
  useEffect(() => {

    localStorage.setItem(
      "noticias",
      JSON.stringify(
        noticias
      )
    );

  }, [noticias]);

  // CREAR NOTICIA
  const crearNoticia =
    () => {

      if (
        !titulo ||
        !descripcion
      ) {

        alert(
          "Completa todos los campos"
        );

        return;
      }

      const nueva = {

        titulo,
        descripcion,
        imagen,

        fecha:
          new Date().toLocaleDateString(),

      };

      setNoticias([
        nueva,
        ...noticias,
      ]);

      setTitulo("");
      setDescripcion("");
      setImagen("");

    };

  // ELIMINAR
  const eliminarNoticia =
    (index: number) => {

      const nuevaLista =
        noticias.filter(
          (_, i) =>
            i !== index
        );

      setNoticias(
        nuevaLista
      );

    };

  return (
    <main className="min-h-screen bg-slate-100 p-10">

      {/* HEADER */}
      <div className="bg-[#0B2E59] text-white rounded-3xl p-8 mb-10">

        <h1 className="text-4xl font-bold">
          Administrar Noticias
        </h1>

        <p className="mt-2 text-gray-200">
          Gestión de noticias institucionales
        </p>

      </div>

      {/* FORMULARIO */}
      <div className="bg-white rounded-3xl shadow-xl p-8 mb-10">

        <h2 className="text-2xl font-bold mb-5">

          Nueva Noticia

        </h2>

        <input
          type="text"
          placeholder="Título"
          value={titulo}
          onChange={(e) =>
            setTitulo(
              e.target.value
            )
          }
          className="w-full border p-4 rounded-xl mb-4"
        />

        <input
          type="text"
          placeholder="URL de imagen"
          value={imagen}
          onChange={(e) =>
            setImagen(
              e.target.value
            )
          }
          className="w-full border p-4 rounded-xl mb-4"
        />

        <textarea
          placeholder="Descripción"
          value={
            descripcion
          }
          onChange={(e) =>
            setDescripcion(
              e.target.value
            )
          }
          className="w-full border p-4 rounded-xl h-32"
        />

        <button
          onClick={
            crearNoticia
          }
          className="mt-5 bg-[#D4AF37] px-8 py-4 rounded-xl font-bold hover:scale-105 transition"
        >

          Publicar Noticia

        </button>

      </div>

      {/* LISTA */}
      <div className="space-y-6">

        {noticias.map(
          (
            noticia,
            index
          ) => (

            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg p-8"
            >

              {noticia.imagen && (

                <img
                  src={
                    noticia.imagen
                  }
                  alt={
                    noticia.titulo
                  }
                  className="w-full h-64 object-cover rounded-2xl mb-5"
                />

              )}

              <h2 className="text-2xl font-bold text-[#0B2E59]">

                {
                  noticia.titulo
                }

              </h2>

              <p className="text-gray-500 mt-2">

                {
                  noticia.fecha
                }

              </p>

              <p className="mt-4 text-gray-700">

                {
                  noticia.descripcion
                }

              </p>

              <button
                onClick={() =>
                  eliminarNoticia(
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